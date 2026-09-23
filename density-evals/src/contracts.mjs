import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

export const VIEWPORT = { width: 1440, height: 900 };
export const CONTEXTS = {
  bare_density: [
    "density-base-ui/skills/SKILL.md",
    "density-css/skills/SKILL.md",
  ],
  full_public_consumer_tools: [
    "density-base-ui/skills/SKILL.md",
    "density-css/skills/SKILL.md",
    "density-www/src/content/docs/tools",
  ],
};

export async function readPromptCatalog(promptsDirectory) {
  const entries = await walk(promptsDirectory);
  const prompts = await Promise.all(
    entries
      .filter(
        (file) =>
          file.endsWith(".md") && !file.endsWith("GENERATOR_CONTRACT.md"),
      )
      .map(async (file) => parsePrompt(await readFile(file, "utf8"), file)),
  );
  return prompts.sort((left, right) => left.id.localeCompare(right.id));
}

export function parsePrompt(content, file = "prompt") {
  const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]+)$/);
  if (!match) throw new Error(`${file} must have YAML-style frontmatter`);
  const metadata = Object.fromEntries(
    match[1]
      .split("\n")
      .map((line) => line.split(":").map((item) => item.trim())),
  );
  if (
    !metadata.id ||
    !["development", "held-out"].includes(metadata.track) ||
    metadata.version !== "v1"
  )
    throw new Error(`${file} has invalid prompt metadata`);
  return { ...metadata, body: match[2].trim(), file };
}

export function validateResultRecord(record) {
  const required = [
    "id",
    "promptId",
    "promptVersion",
    "track",
    "context",
    "density",
    "generator",
    "reviewer",
    "scaffoldVersion",
    "rubricVersion",
    "documentation",
    "gates",
    "review",
    "artifacts",
    "timestamps",
    "errors",
  ];
  const missing = required.filter((field) => !(field in record));
  if (missing.length)
    throw new Error(`Result record missing: ${missing.join(", ")}`);
  if (!CONTEXTS[record.context])
    throw new Error(`Unknown context: ${record.context}`);
  if (!["pass", "needs_work", "fail"].includes(record.review.verdict))
    throw new Error("Invalid reviewer verdict");
  return record;
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) =>
        entry.isDirectory()
          ? walk(path.join(directory, entry.name))
          : path.join(directory, entry.name),
      ),
    )
  ).flat();
}
