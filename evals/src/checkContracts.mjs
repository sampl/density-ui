import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readPromptCatalog } from "./contracts.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const prompts = await readPromptCatalog(path.join(root, "prompts/v1"));
const development = prompts.filter((prompt) => prompt.track === "development");
const heldOut = prompts.filter((prompt) => prompt.track === "held-out");
if (development.length !== 6 || heldOut.length !== 2)
  throw new Error("v1 requires six development and two held-out prompts");
const referenceMetadata = JSON.parse(
  await readFile(path.join(root, "references/v1/metadata.json"), "utf8"),
);
if (
  referenceMetadata.references.length !== 4 ||
  !referenceMetadata.reviewerOnly
)
  throw new Error("v1 requires four reviewer-only references");
await Promise.all(
  ["rubrics/v1.md", "rubrics/v1.schema.json", "scaffold/v1/package.json"].map(
    (file) => access(path.join(root, file)),
  ),
);
await access(path.join(root, "prompts/v1/GENERATOR_CONTRACT.md"));
console.log(
  `Validated ${prompts.length} prompts and ${referenceMetadata.references.length} reviewer references.`,
);
