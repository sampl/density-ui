import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const packageDirectory = fileURLToPath(new URL("../../..", import.meta.url));
const sourceDirectory = join(packageDirectory, "src/react");
const legacyAttribute = ["data", "density"].join("-");

const findLegacyAttributes = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const legacyAttributePaths = [];

  for (const entry of entries) {
    const entryPath = join(directory, entry.name);

    if (entry.isDirectory()) {
      legacyAttributePaths.push(...(await findLegacyAttributes(entryPath)));
      continue;
    }

    if (!entry.isFile()) continue;

    const source = await readFile(entryPath, "utf8");
    if (source.includes(legacyAttribute)) {
      legacyAttributePaths.push(relative(packageDirectory, entryPath));
    }
  }

  return legacyAttributePaths;
};

const legacyAttributePaths = await findLegacyAttributes(sourceDirectory);

if (legacyAttributePaths.length > 0) {
  console.error(
    `Replace legacy ${legacyAttribute} attributes with data-dn- in:\n${legacyAttributePaths.join("\n")}`,
  );
  process.exit(1);
}

console.log("Verified base UI source contains no legacy Density attributes.");
