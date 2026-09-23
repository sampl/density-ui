import { randomUUID } from "node:crypto";
import {
  access,
  cp,
  mkdir,
  readdir,
  readFile,
  symlink,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { CONTEXTS, VIEWPORT, validateResultRecord } from "./contracts.mjs";
import {
  documentationHashes,
  snapshotDocumentation,
} from "./documentation.mjs";
import { inspectSourcePolicy } from "./policy.mjs";

export async function runEvaluation({
  prompt,
  context,
  density,
  generator,
  browser,
  reviewer,
  reviewMaterials,
  documentation = [],
  artifactDirectory,
  scaffoldDirectory,
}) {
  if (!CONTEXTS[context]) throw new Error(`Unknown context: ${context}`);
  const startedAt = new Date().toISOString();
  const id = randomUUID();
  const directory = path.join(artifactDirectory, prompt.id);
  if (await exists(directory))
    throw new Error(
      `Evaluation artifacts already exist at ${directory}; choose a new --run-name to rerun this prompt`,
    );
  await copyScaffold(scaffoldDirectory, directory);
  const documentationDirectory = path.join(directory, "documentation");
  await snapshotDocumentation(documentation, documentationDirectory);
  const input = {
    directory,
    prompt,
    context,
    tools: CONTEXTS[context],
    viewport: VIEWPORT,
    maxRevisions: 2,
    documentation,
  };
  const generation = await generator(input);
  const sourceDirectory = path.join(directory, "source");
  await snapshotSource(directory, sourceDirectory);
  const gates = await runHardGates(directory);
  const passedHardGates = gates.every((gateResult) => gateResult.passed);
  let screenshot = null;
  let review = skippedReview("hard_gate_failure");
  const errors = [...(generation.errors ?? [])];
  if (passedHardGates) {
    try {
      screenshot = await browser({
        directory,
        viewport: VIEWPORT,
        output: path.join(directory, "screenshot.png"),
      });
      if (!(await exists(screenshot)))
        throw new Error(
          `Browser adapter did not create screenshot: ${screenshot}`,
        );
      gates.push({
        gate: "renders_fixed_viewport",
        passed: true,
        details: `${VIEWPORT.width}x${VIEWPORT.height}`,
      });
      review = await reviewer({
        screenshot,
        rubric: reviewMaterials.rubric,
        references: reviewMaterials.references,
        promptId: prompt.id,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      gates.push({
        gate: "renders_fixed_viewport",
        passed: false,
        details: message,
      });
      errors.push(message);
      review = skippedReview("screenshot_failure");
    }
  }
  const record = validateResultRecord({
    id,
    promptId: prompt.id,
    promptVersion: prompt.version,
    track: prompt.track,
    context,
    density,
    generator: generation.config ?? {},
    reviewer: review.config ?? {},
    scaffoldVersion: "v1",
    rubricVersion: "v1",
    documentation: documentationHashes(documentation),
    gates,
    review,
    artifacts: {
      directory,
      sourceDirectory,
      documentationDirectory,
      screenshot,
    },
    timestamps: { startedAt, completedAt: new Date().toISOString() },
    errors,
  });
  await writeJson(path.join(directory, "result.json"), record);
  return record;
}

export async function copyScaffold(scaffoldDirectory, directory) {
  const absoluteScaffoldDirectory = path.resolve(scaffoldDirectory);
  const scaffoldDependencies = path.join(
    absoluteScaffoldDirectory,
    "node_modules",
  );
  if (!(await exists(scaffoldDependencies)))
    throw new Error(
      `Scaffold dependencies are unavailable at ${scaffoldDependencies}; install the workspace before running evals`,
    );
  await cp(absoluteScaffoldDirectory, directory, {
    recursive: true,
    // The package manager's links are relative to the committed scaffold path.
    // Reusing that directory keeps each generated app isolated without copying or reinstalling dependencies.
    filter: (source) => path.basename(source) !== "node_modules",
  });
  await symlink(
    scaffoldDependencies,
    path.join(directory, "node_modules"),
    "dir",
  );
}

export function commandAdapter(command, kind) {
  if (!command) throw new Error(`${kind} command is required`);
  return async (input) =>
    parseAdapterOutput(await runCommand(command, input), kind);
}

export function browserCommandAdapter(command) {
  return async ({ output, ...input }) => {
    if (!command) return captureWithLocalPlaywright({ output, ...input });
    const result = parseAdapterOutput(
      await runCommand(command, { output, ...input }),
      "browser",
    );
    return result.screenshot ?? output;
  };
}

export async function runHardGates(directory) {
  const build = await runCommand(
    "pnpm run build",
    { directory },
    { cwd: directory },
  );
  const files = await readSourceFiles(directory);
  const policyViolations = inspectSourcePolicy(files);
  const densityFiles = files.filter((file) =>
    /(?:density-base-ui|density-css)/.test(file.content),
  );
  return [
    {
      gate: "build",
      passed: build.exitCode === 0,
      details: outputSummary(build),
    },
    {
      gate: "uses_density",
      passed: densityFiles.length > 0,
      details: densityFiles.length
        ? `Density imports in ${densityFiles.map((file) => file.path).join(", ")}`
        : "No Density imports found",
    },
    {
      gate: "policy",
      passed: policyViolations.length === 0,
      details: policyViolations,
    },
  ];
}

async function captureWithLocalPlaywright({ directory, viewport, output }) {
  let playwright;
  try {
    playwright = await import("playwright");
  } catch {
    throw new Error(
      "No --browser-command was supplied and local Playwright is unavailable",
    );
  }
  const port = 4173;
  const server = spawn(
    "pnpm",
    ["exec", "vite", "--host", "127.0.0.1", "--port", String(port)],
    { cwd: directory, stdio: "ignore" },
  );
  try {
    await waitForServer(`http://127.0.0.1:${port}`);
    const browser = await playwright.chromium.launch();
    try {
      const page = await browser.newPage({ viewport });
      await page.goto(`http://127.0.0.1:${port}`, { waitUntil: "networkidle" });
      await page.screenshot({ path: output });
    } finally {
      await browser.close();
    }
  } finally {
    server.kill();
  }
  return output;
}

async function runCommand(command, input, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn("/bin/sh", ["-lc", command], {
      cwd: options.cwd,
      stdio: ["pipe", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", reject);
    child.on("close", (exitCode) => resolve({ stdout, stderr, exitCode }));
    child.stdin.end(JSON.stringify(input));
  });
}

function parseAdapterOutput(result, kind) {
  if (result.exitCode !== 0)
    throw new Error(`${kind} adapter failed: ${outputSummary(result)}`);
  try {
    return JSON.parse(result.stdout);
  } catch {
    throw new Error(
      `${kind} adapter must write exactly one JSON object to stdout`,
    );
  }
}

async function readSourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries
      .filter(
        (entry) => !["node_modules", "dist", "source"].includes(entry.name),
      )
      .map(async (entry) => {
        const entryPath = path.join(directory, entry.name);
        if (entry.isDirectory()) return readSourceFiles(entryPath);
        if (!/\.(?:[cm]?[jt]sx?|css)$/.test(entry.name)) return [];
        return [
          { path: entryPath, content: await readFile(entryPath, "utf8") },
        ];
      }),
  );
  return nested.flat();
}

async function snapshotSource(directory, sourceDirectory) {
  await mkdir(sourceDirectory, { recursive: true });
  const entries = await readdir(directory, { withFileTypes: true });
  await Promise.all(
    entries
      .filter(
        (entry) => !["source", "node_modules", "dist"].includes(entry.name),
      )
      .map((entry) =>
        cp(
          path.join(directory, entry.name),
          path.join(sourceDirectory, entry.name),
          { recursive: true },
        ),
      ),
  );
}

function skippedReview(reason) {
  return {
    verdict: "fail",
    score: null,
    categories: [],
    attributions: [],
    recommendations: [],
    config: { skipped: reason },
  };
}
function outputSummary({ stdout, stderr }) {
  return `${stdout}${stderr}`.trim().slice(-2000);
}
async function writeJson(file, value) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify(value, null, 2)}\n`);
}
async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}
async function waitForServer(url) {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      /* server is still starting */
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Timed out waiting for ${url}`);
}
