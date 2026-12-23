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
const annotations = JSON.parse(
  fs.readFileSync(
    path.join(
      packageDirectory,
      "src/react/component-api/componentApiAnnotations.json",
    ),
    "utf8",
  ),
);
const metadata = extractComponentApi({
  entryFile: path.join(packageDirectory, "src/react/index.ts"),
  packageDirectory,
  annotations,
});
const annotationErrors = validateComponentApiAnnotations(metadata, annotations);
if (annotationErrors.length > 0) throw new Error(annotationErrors.join("\n"));
const jsonPath = path.join(
  packageDirectory,
  "src/react/component-api/generated/component-api.json",
);

fs.mkdirSync(path.dirname(jsonPath), { recursive: true });
const metadataJson = await prettier.format(JSON.stringify(metadata), {
  parser: "json",
});
fs.writeFileSync(jsonPath, metadataJson);
