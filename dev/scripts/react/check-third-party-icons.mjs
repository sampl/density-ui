import { accessSync, constants, readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const forbiddenIconPackages = new Set([
  "lucide-react",
  "react-icons",
  "@heroicons/react",
  "@mdi/js",
  "@mdi/react",
  "@radix-ui/react-icons",
  "@tabler/icons-react",
  "phosphor-react",
  "react-feather",
  "feather-icons",
  "bootstrap-icons",
  "@fortawesome/",
  "iconoir-react",
  "ant-design/icons",
  "ionicons",
]);
const forbiddenIconPrefixes = new Set(
  [...forbiddenIconPackages].filter((name) => name.endsWith("/")),
);
const forbiddenIconExact = new Set(
  [...forbiddenIconPackages].filter((name) => !name.endsWith("/")),
);

const allowedSourceExtensions = new Set([".ts", ".tsx", ".js", ".jsx"]);

const importPatterns = [
  /\bimport\s+[\s\S]+?\s+from\s+["'`]([^"'`]+)["'`]/g,
  /\bimport\s+["'`]([^"'`]+)["'`]/g,
  /\bexport\s+[\s\S]+?\s+from\s+["'`]([^"'`]+)["'`]/g,
  /\bimport\s*\(\s*["'`]([^"'`]+)["'`]\s*\)/g,
  /\brequire\s*\(\s*["'`]([^"'`]+)["'`]\s*\)/g,
];

let packageRoot = defaultPackageRoot(
  fileURLToPath(new URL("../../..", import.meta.url)),
);
const rootArgIndex = process.argv.indexOf("--root");
if (rootArgIndex !== -1 && process.argv[rootArgIndex + 1]) {
  packageRoot = resolve(process.cwd(), process.argv[rootArgIndex + 1]);
}

const sourceRoot = join(packageRoot, "src/react");
const packageJsonPath = join(packageRoot, "package.json");

const packageJson = JSON.parse(readFileSync(packageJsonPath, "utf8"));
const dependencyViolations = collectDependencyViolations(packageJson);
const sourceViolations = collectSourceViolations(sourceRoot, packageRoot);

if (dependencyViolations.length > 0 || sourceViolations.length > 0) {
  const details = [
    ...dependencyViolations.map((violation) => `dependency: ${violation}`),
    ...sourceViolations.map((violation) => `source: ${violation}`),
  ].join("\n");

  console.error(
    "Do not use third-party icon packages in density-react. Use internal icons in src/shared/icons.\n" +
      details,
  );
  process.exit(1);
}

console.log(
  "Verified density-react does not import or depend on third-party icon libraries.",
);

function collectDependencyViolations(packageJson) {
  return ["dependencies", "peerDependencies", "devDependencies"].flatMap(
    (dependencyType) => {
      const dependencies = packageJson[dependencyType] || {};
      return Object.keys(dependencies)
        .filter(isForbiddenIconDependency)
        .map((dependencyName) => `${dependencyType}: ${dependencyName}`);
    },
  );
}

function collectSourceViolations(sourceRoot, packageRoot) {
  const files = findSourceFiles(sourceRoot);
  const violations = [];

  for (const sourceFile of files) {
    const source = readFileSync(sourceFile, "utf8");
    const lines = source.split(/\r?\n/);

    for (let index = 0; index < lines.length; index += 1) {
      const line = lines[index];
      for (const pattern of importPatterns) {
        const regex = new RegExp(pattern);
        let match;
        while ((match = regex.exec(line))) {
          const moduleSpecifier = match[1];
          if (isForbiddenIconDependency(moduleSpecifier)) {
            const relativeSource = relative(packageRoot, sourceFile);
            violations.push(
              `${relativeSource}:${index + 1}:${match.index + 1} imports ${moduleSpecifier}`,
            );
          }
        }
      }
    }
  }

  return violations;
}

function findSourceFiles(directory) {
  const entries = readdirSync(directory, { withFileTypes: true });
  const sourceFiles = [];
  for (const entry of entries) {
    const entryPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules") {
        continue;
      }
      sourceFiles.push(...findSourceFiles(entryPath));
      continue;
    }

    const extension = entry.name.slice(entry.name.lastIndexOf("."));
    const isSourceFile =
      allowedSourceExtensions.has(extension) && !entry.name.includes(".test.");
    if (isSourceFile) sourceFiles.push(entryPath);
  }
  return sourceFiles;
}

function isForbiddenIconDependency(moduleSpecifier) {
  if (!moduleSpecifier || isLocalModule(moduleSpecifier)) {
    return false;
  }

  const packageName = getPackageName(moduleSpecifier);
  if (forbiddenIconExact.has(packageName)) return true;

  return Array.from(forbiddenIconPrefixes).some((prefix) => {
    const rawPrefix = prefix.slice(0, -1);
    return packageName.startsWith(rawPrefix);
  });
}

function getPackageName(moduleSpecifier) {
  if (moduleSpecifier.startsWith("@")) {
    const [scope, packageName] = moduleSpecifier.split("/");
    return packageName ? `${scope}/${packageName}` : scope;
  }

  return moduleSpecifier.split("/")[0];
}

function isLocalModule(moduleSpecifier) {
  return (
    moduleSpecifier.startsWith(".") ||
    moduleSpecifier.startsWith("/") ||
    moduleSpecifier.startsWith("node:")
  );
}

function defaultPackageRoot(scriptDirectory) {
  let currentDirectory = scriptDirectory;
  while (currentDirectory !== "/") {
    const candidate = join(currentDirectory, "package.json");
    try {
      accessSync(candidate, constants.R_OK);
      return currentDirectory;
    } catch {
      const parent = currentDirectory.replace(/\/[^/]+$/, "");
      if (parent === currentDirectory) {
        break;
      }
      currentDirectory = parent;
    }
  }

  throw new Error("Could not find a package root containing package.json.");
}
