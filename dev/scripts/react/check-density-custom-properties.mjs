import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const packageDirectory = fileURLToPath(new URL("../../..", import.meta.url));
const sourceDirectory = join(packageDirectory, "src/react");

// Base UI supplies these positioning and transition measurements to its parts.
const allowedExternalProperties = new Set([
  "--accordion-panel-height",
  "--active-tab-left",
  "--active-tab-top",
  "--active-tab-width",
  "--active-tab-height",
  "--anchor-width",
  "--available-height",
  "--available-width",
  "--transform-origin",
]);
const sourceExtensions = new Set([".css", ".ts", ".tsx"]);

const findSourceFiles = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const sourceFiles = [];

  for (const entry of entries) {
    const entryPath = join(directory, entry.name);
    if (entry.isDirectory())
      sourceFiles.push(...(await findSourceFiles(entryPath)));
    if (
      entry.isFile() &&
      sourceExtensions.has(entry.name.slice(entry.name.lastIndexOf("."))) &&
      !entry.name.includes(".test.")
    ) {
      sourceFiles.push(entryPath);
    }
  }

  return sourceFiles;
};

const violations = [];
for (const sourceFile of await findSourceFiles(sourceDirectory)) {
  const source = await readFile(sourceFile, "utf8");
  const propertyUses = source.matchAll(/var\(\s*(--[\w-]+)/g);

  for (const propertyUse of propertyUses) {
    const property = propertyUse[1];
    if (
      !property.startsWith("--dn-") &&
      !allowedExternalProperties.has(property)
    ) {
      violations.push(`${relative(sourceDirectory, sourceFile)} (${property})`);
    }
  }
}

if (violations.length > 0) {
  console.error(
    "Use Density --dn-* custom properties in Base UI source. Add only documented Base UI-provided properties to the allowlist:\n" +
      violations.join("\n"),
  );
  process.exit(1);
}

console.log("Verified base UI source uses only Density custom properties.");
