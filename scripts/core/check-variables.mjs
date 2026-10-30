import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  densityThemeVariables,
  densityVariables,
} from "../../src/core/variables.mjs";
import { inspectDensityTheme } from "../../src/core/theme-check.mjs";

const packageDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const customPropertyPattern = /--[A-Za-z0-9_-]+/g;
const declarationPattern = /(^|[;{]\s*)(--[A-Za-z0-9_-]+)\s*:/gm;
const variableReferencePattern = /var\(\s*(--[A-Za-z0-9_-]+)/g;
const themesDirectory = path.join(packageDirectory, "src/core", "themes");

const stripComments = (source) => source.replaceAll(/\/\*[\s\S]*?\*\//g, "");

const getCssFiles = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const paths = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) return getCssFiles(entryPath);
      return entry.name.endsWith(".css") ? [entryPath] : [];
    }),
  );
  return paths.flat();
};

const collectMatches = (source, pattern, matchIndex) => {
  const matches = new Set();
  for (const match of source.matchAll(pattern)) matches.add(match[matchIndex]);
  return matches;
};

const formatList = (heading, values) =>
  values.length === 0
    ? ""
    : `${heading}:\n${values.map((value) => `  - ${value}`).join("\n")}\n`;

export const inspectVariables = async ({
  sourceDirectory = path.join(packageDirectory, "src/core"),
  variables = densityVariables,
} = {}) => {
  const declarations = new Set();
  const references = new Set();
  const rogueProperties = new Set();
  const files = await getCssFiles(sourceDirectory);

  for (const file of files) {
    const source = stripComments(await readFile(file, "utf8"));
    const declared = collectMatches(source, declarationPattern, 2);
    const referenced = collectMatches(source, variableReferencePattern, 1);
    for (const property of [...declared, ...referenced]) {
      if (!property.startsWith("--dn-")) rogueProperties.add(property);
    }
    for (const property of declared) declarations.add(property);
    for (const property of referenced) references.add(property);
  }

  const registered = new Set(variables.map((variable) => variable.name));
  const undocumentedDeclarations = [...declarations]
    .filter((name) => name.startsWith("--dn-") && !registered.has(name))
    .sort();
  const imaginaryVariables = [...registered]
    .filter((name) => !declarations.has(name))
    .sort();
  const undefinedReferences = [...references]
    .filter((name) => name.startsWith("--dn-") && !declarations.has(name))
    .sort();
  const definitionOnly = variables
    .filter(
      (variable) =>
        declarations.has(variable.name) && !references.has(variable.name),
    )
    .sort(
      (left, right) =>
        left.owner.localeCompare(right.owner) ||
        left.name.localeCompare(right.name),
    );

  return {
    rogueProperties: [...rogueProperties].sort(),
    undocumentedDeclarations,
    imaginaryVariables,
    undefinedReferences,
    definitionOnly,
  };
};

export const inspectThemeVariables = async ({
  sourceFile = path.join(themesDirectory, "density-modern.css"),
  variables = densityThemeVariables,
} = {}) => {
  const source = stripComments(await readFile(sourceFile, "utf8"));
  if (variables === densityThemeVariables) {
    const report = inspectDensityTheme(source);
    return { ...report, imaginaryVariables: report.missingDeclarations };
  }
  const declarations = collectMatches(source, declarationPattern, 2);
  const documented = new Set(variables.map((variable) => variable.name));

  return {
    undocumentedDeclarations: [...declarations]
      .filter((name) => name.startsWith("--dn-") && !documented.has(name))
      .sort(),
    imaginaryVariables: [...documented]
      .filter((name) => !declarations.has(name))
      .sort(),
  };
};

export const inspectThemes = async () => {
  const files = (await readdir(themesDirectory, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.endsWith(".css"))
    .map((entry) => path.join(themesDirectory, entry.name));

  return Promise.all(
    files.map(async (sourceFile) => ({
      sourceFile,
      report: await inspectThemeVariables({ sourceFile }),
    })),
  );
};

export const validateVariables = async (options) => {
  const [report, themes] = await Promise.all([
    inspectVariables(options),
    inspectThemes(),
  ]);
  const themeErrors = themes.flatMap(({ sourceFile, report: themeReport }) =>
    themeReport.errors.map((error) => `${path.basename(sourceFile)}\n${error}`),
  );
  const errors = [
    formatList(
      "Custom properties must use the --dn- namespace",
      report.rogueProperties,
    ),
    formatList(
      "CSS declarations missing from the registry",
      report.undocumentedDeclarations,
    ),
    formatList(
      "Registry variables missing from CSS",
      report.imaginaryVariables,
    ),
    formatList(
      "var() references without a declaration",
      report.undefinedReferences,
    ),
    ...themeErrors,
  ].filter(Boolean);
  return { ...report, themes, errors };
};

const printDefinitionOnlyReport = (definitionOnly) => {
  if (definitionOnly.length === 0) {
    console.log("No definition-only Density variables.");
    return;
  }
  console.log(
    "Definition-only Density variables (allowed external configuration hooks):",
  );
  for (const [owner, variables] of Object.entries(
    Object.groupBy(definitionOnly, (variable) => variable.owner),
  )) {
    console.log(`\n${owner}`);
    for (const variable of variables) console.log(`  - ${variable.name}`);
  }
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const report = await validateVariables();
  if (process.argv.includes("--report"))
    printDefinitionOnlyReport(report.definitionOnly);
  if (report.errors.length > 0) {
    console.error(report.errors.join("\n"));
    process.exitCode = 1;
  }
}
