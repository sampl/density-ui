import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import prettier from "prettier";
import {
  extractComponentApi,
  validateComponentApiAnnotations,
} from "./component-api-extractor.mjs";

const packageDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../..",
);
const artifactPath = path.join(
  packageDirectory,
  "src/react/component-api/generated/component-api.json",
);
const annotations = JSON.parse(
  fs.readFileSync(
    path.join(
      packageDirectory,
      "src/react/component-api/componentApiAnnotations.json",
    ),
    "utf8",
  ),
);
const expected = await prettier.format(
  JSON.stringify(
    extractComponentApi({
      entryFile: path.join(packageDirectory, "src/react/index.ts"),
      packageDirectory,
      annotations,
    }),
  ),
  { parser: "json" },
);
const metadata = JSON.parse(expected);
const annotationErrors = validateComponentApiAnnotations(metadata, annotations);
if (annotationErrors.length > 0) throw new Error(annotationErrors.join("\n"));

if (fs.readFileSync(artifactPath, "utf8") !== expected) {
  throw new Error(
    "Generated component API metadata is stale. Run pnpm generate:component-api.",
  );
}
