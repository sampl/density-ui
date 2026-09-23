import path from "node:path";
import { mkdir, readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { execFileSync, spawn } from "node:child_process";
import { readPromptCatalog } from "./contracts.mjs";
import { readPublicDocumentation } from "./documentation.mjs";
import { renderGallery } from "./gallery.mjs";
import { startDemo } from "./demo.mjs";
import {
  browserCommandAdapter,
  commandAdapter,
  runEvaluation,
} from "./runner.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await main();
}

export async function main(argumentsList = process.argv.slice(2)) {
  const commandArgument = argumentsList[0];
  const command = ["demo", "gallery", "preview", "run"].includes(
    commandArgument,
  )
    ? commandArgument
    : "run";
  const rawArguments =
    command === "run" && commandArgument !== "run"
      ? argumentsList
      : argumentsList.slice(1);
  const optionsArguments = rawArguments.filter((argument) => argument !== "--");
  if (optionsArguments.includes("--help") || optionsArguments.includes("-h")) {
    console.log(usage(command));
    return;
  }
  const options = parseOptions(optionsArguments);

  if (command === "gallery") {
    const source = options.artifacts ?? path.join(root, "artifacts");
    const output =
      options.output ?? path.join(root, "artifacts", "gallery.html");
    await renderGallery(source, output);
    console.log(`Wrote ${output}`);
  } else if (command === "preview") {
    const directory = await resolvePreviewDirectory(options, root);
    await startPreview(directory);
  } else if (command === "demo") {
    const directory = await resolveDemoDirectory(options, root);
    await startDemo(directory, options.port ? Number(options.port) : 4173);
  } else if (command === "run") {
    if (!options.generatorCommand)
      throw new Error('run requires --generator-command "<command>"');
    const prompts = await readPromptCatalog(path.join(root, "prompts/v1"));
    const selected = options.prompt
      ? prompts.filter((prompt) => prompt.id === options.prompt)
      : prompts;
    if (!selected.length)
      throw new Error(`No prompt found for ${options.prompt}`);
    const context = options.context ?? "full_public_consumer_tools";
    const artifacts = resolveRunDirectory(options);
    await prepareRunDirectory(artifacts, Boolean(options.runName));
    const rubric = await readFile(path.join(root, "rubrics/v1.md"), "utf8");
    const references = JSON.parse(
      await readFile(path.join(root, "references/v1/metadata.json"), "utf8"),
    );
    const documentation = await readPublicDocumentation(path.join(root, ".."));
    const reviewer = options.reviewerCommand
      ? commandAdapter(options.reviewerCommand, "reviewer")
      : async () => ({
          verdict: "needs_work",
          score: null,
          categories: [],
          attributions: [],
          recommendations: [],
          config: { skipped: "no_reviewer_command" },
        });
    const density = {
      commit: gitCommit(),
      packageVersions: {
        "density-base-ui": "workspace:*",
        "density-css": "workspace:*",
      },
    };
    const failures = [];
    for (const prompt of selected) {
      try {
        const record = await runEvaluation({
          prompt,
          context,
          density,
          generator: commandAdapter(options.generatorCommand, "generator"),
          browser: browserCommandAdapter(options.browserCommand),
          reviewer,
          reviewMaterials: { rubric, references },
          documentation,
          artifactDirectory: artifacts,
          scaffoldDirectory: path.join(root, "scaffold/v1"),
        });
        console.log(
          `${record.promptId}: ${record.review.verdict} (${record.artifacts.directory})`,
        );
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        failures.push(`${prompt.id}: ${message}`);
        console.error(`${prompt.id}: failed (${message})`);
      }
    }
    if (failures.length)
      throw new Error(
        `Evaluation batch completed with failures:\n${failures.join("\n")}`,
      );
  } else {
    throw new Error(usage("run"));
  }
}

export function parseOptions(values) {
  const options = {};
  for (let index = 0; index < values.length; index += 1) {
    const option = values[index];
    if (!option.startsWith("--"))
      throw new Error(`Unexpected argument: ${option}`);
    const key = option
      .slice(2)
      .replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    if (option === "--retry") {
      options.retry = true;
      continue;
    }
    const value = values[index + 1];
    if (!value || value.startsWith("--"))
      throw new Error(`Missing value for ${option}`);
    options[key] = value;
    index += 1;
  }
  return options;
}

export function resolveArtifactDirectory(options, rootDirectory = root) {
  if (options.artifacts) return options.artifacts;
  return path.join(
    rootDirectory,
    "artifacts",
    ...(options.retry ? ["retries"] : []),
  );
}

export function createRunDirectory(artifactsDirectory, date = new Date()) {
  return path.join(artifactsDirectory, timestampPrefix(date));
}

export function resolveRunDirectory(
  options,
  rootDirectory = root,
  date = new Date(),
) {
  const artifactsDirectory = resolveArtifactDirectory(options, rootDirectory);
  const runName = options.runName;
  if (runName) {
    if (!isRunName(runName))
      throw new Error(
        "--run-name must start with a UTC timestamp such as 20260827T221916Z-first-round",
      );
    return path.join(artifactsDirectory, runName);
  }
  return createRunDirectory(artifactsDirectory, date);
}

export async function prepareRunDirectory(directory, reuseExisting) {
  await mkdir(path.dirname(directory), { recursive: true });
  await mkdir(directory, { recursive: reuseExisting });
  return directory;
}

export function timestampPrefix(date) {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

function isRunName(value) {
  return /^\d{8}T\d{6}Z(?:-[a-z0-9]+(?:-[a-z0-9]+)*)?$/i.test(value);
}

export async function resolvePreviewDirectory(options, rootDirectory = root) {
  if (!options.run) throw new Error("preview requires --run <timestamped-run>");
  if (!options.prompt) throw new Error("preview requires --prompt <id>");
  const runDirectory = path.isAbsolute(options.run)
    ? options.run
    : path.join(rootDirectory, "artifacts", options.run);
  const directory = path.join(runDirectory, options.prompt);
  const entries = await readdir(directory);
  if (!entries.includes("package.json"))
    throw new Error(`No previewable evaluation at ${directory}`);
  return directory;
}

export async function resolveDemoDirectory(options, rootDirectory = root) {
  if (!options.run) throw new Error("demo requires --run <timestamped-run>");
  const directory = path.isAbsolute(options.run)
    ? options.run
    : path.join(rootDirectory, "artifacts", options.run);
  const entries = await readdir(directory, { withFileTypes: true });
  if (!entries.some((entry) => entry.isDirectory()))
    throw new Error(`No evaluation apps found in ${directory}`);
  return directory;
}

export function startPreview(directory, spawnProcess = spawn) {
  return new Promise((resolve, reject) => {
    const server = spawnProcess(
      "pnpm",
      ["exec", "vite", "--host", "127.0.0.1"],
      { cwd: directory, stdio: "inherit" },
    );
    server.once("error", reject);
    server.once("close", (exitCode) => {
      if (exitCode === 0) resolve();
      else
        reject(
          new Error(`Preview server exited with code ${exitCode ?? "unknown"}`),
        );
    });
  });
}

function gitCommit() {
  try {
    return execFileSync("git", ["rev-parse", "HEAD"], {
      cwd: root,
      encoding: "utf8",
    }).trim();
  } catch {
    return "unknown";
  }
}

function usage(selectedCommand) {
  if (selectedCommand === "gallery")
    return "Usage: pnpm --filter density-evals gallery -- [--artifacts <directory>] [--output <file>]";
  if (selectedCommand === "preview")
    return "Usage: pnpm --filter density-evals preview -- --run <timestamped-run> --prompt <id>";
  if (selectedCommand === "demo")
    return "Usage: pnpm --filter density-evals demo -- --run <timestamped-run> [--port <port>]";
  return 'Usage: pnpm --filter density-evals run -- --generator-command "<command>" [--reviewer-command "<command>"] [--browser-command "<command>"] [--prompt <id>] [--context bare_density|full_public_consumer_tools] [--retry] [--artifacts <directory>] [--run-name <timestamped-name>]';
}
