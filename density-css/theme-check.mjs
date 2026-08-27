import { densityThemeVariableNames } from "./variables.mjs";

const declarationPattern = /(^|[;{]\s*)(--[A-Za-z0-9_-]+)\s*:/gm;

const stripComments = (source) => source.replaceAll(/\/\*[\s\S]*?\*\//g, "");

const collectDeclarations = (source) => {
  const declarations = new Set();

  for (const match of stripComments(source).matchAll(declarationPattern)) {
    declarations.add(match[2]);
  }

  return declarations;
};

/** Inspects a theme stylesheet against Density's public token contract. */
export const inspectDensityTheme = (source) => {
  const declarations = collectDeclarations(source);
  const documented = new Set(densityThemeVariableNames);
  const undocumentedDeclarations = [...declarations]
    .filter((name) => name.startsWith("--dn-") && !documented.has(name))
    .sort();
  const missingDeclarations = [...documented]
    .filter((name) => !declarations.has(name))
    .sort();
  const errors = [
    ...(undocumentedDeclarations.length > 0
      ? [
          `Theme declarations missing from the theme registry:\n${undocumentedDeclarations
            .map((name) => `  - ${name}`)
            .join("\n")}`,
        ]
      : []),
    ...(missingDeclarations.length > 0
      ? [
          `Theme registry variables missing from the theme:\n${missingDeclarations
            .map((name) => `  - ${name}`)
            .join("\n")}`,
        ]
      : []),
  ];

  return { undocumentedDeclarations, missingDeclarations, errors };
};

/** Validates a theme stylesheet and throws a readable error when it is incomplete. */
export const validateDensityTheme = (source) => {
  const report = inspectDensityTheme(source);

  if (report.errors.length > 0) throw new Error(report.errors.join("\n"));

  return report;
};
