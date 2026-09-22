import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const packageDirectory = fileURLToPath(new URL("../", import.meta.url));
const sourceDirectory = join(packageDirectory, "src");
const retiredAttributes = ["data-density-", "data-dn-presentation"];

const findRetiredAttributes = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const retiredAttributePaths = [];

  for (const entry of entries) {
    const entryPath = join(directory, entry.name);

    if (entry.isDirectory()) {
      retiredAttributePaths.push(...(await findRetiredAttributes(entryPath)));
      continue;
    }

    if (!entry.isFile()) continue;

    const source = await readFile(entryPath, "utf8");
    if (retiredAttributes.some((attribute) => source.includes(attribute))) {
      retiredAttributePaths.push(relative(packageDirectory, entryPath));
    }
  }

  return retiredAttributePaths;
};

const retiredAttributePaths = await findRetiredAttributes(sourceDirectory);

if (retiredAttributePaths.length > 0) {
  console.error(
    `Replace retired Density attributes in:\n${retiredAttributePaths.join("\n")}`,
  );
  process.exit(1);
}

console.log("Verified site source contains no retired Density attributes.");
