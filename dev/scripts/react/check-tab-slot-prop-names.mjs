import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = fileURLToPath(new URL("../../..", import.meta.url));
const sourceRoot = join(packageRoot, "src/react");
const forbiddenPropNames = [/\bchildStart\b/, /\bchildEnd\b/];

function getComponentSourceFiles(directoryPath) {
  return readdirSync(directoryPath, { withFileTypes: true }).flatMap(
    (entry) => {
      const entryPath = join(directoryPath, entry.name);

      if (entry.isDirectory()) {
        return getComponentSourceFiles(entryPath);
      }

      return entry.isFile() &&
        /\.(?:ts|tsx)$/.test(entry.name) &&
        !/\.test\.(?:ts|tsx)$/.test(entry.name)
        ? [entryPath]
        : [];
    },
  );
}

const violations = getComponentSourceFiles(sourceRoot).flatMap((sourcePath) => {
  const source = readFileSync(sourcePath, "utf8");
  const invalidPropNames = forbiddenPropNames
    .filter((forbiddenPropName) => forbiddenPropName.test(source))
    .map((forbiddenPropName) => forbiddenPropName.source.slice(2, -2));

  return invalidPropNames.length > 0
    ? [`${relative(packageRoot, sourcePath)}: ${invalidPropNames.join(", ")}`]
    : [];
});

if (violations.length > 0) {
  throw new Error(
    `Component source must use childrenStart and childrenEnd, not:\n${violations.join("\n")}`,
  );
}

console.log("component sources use childrenStart and childrenEnd");
