import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { densityThemeVariables } from "../../../src/theme/index.mjs";
import { validateTheme } from "../../../src/theme/validate.mjs";

const themesDirectory = fileURLToPath(
  new URL("../../../src/theme/themes/", import.meta.url),
);

export const inspectThemeVariables = async ({
  sourceFile = path.join(themesDirectory, "density-modern-light.css"),
} = {}) => {
  const report = validateTheme(await readFile(sourceFile, "utf8"), {
    from: sourceFile,
  });
  // Contrast findings need separate palette review; this audit owns catalog consistency only.
  const contract = report.findings.filter(({ code }) =>
    ["missing-variable", "unknown-variable", "derived-variable"].includes(code),
  );
  const namesFor = (code) =>
    [
      ...new Set(
        contract
          .filter((finding) => finding.code === code)
          .flatMap(({ variables }) => variables),
      ),
    ].sort();
  return {
    undocumentedDeclarations: namesFor("unknown-variable"),
    imaginaryVariables: namesFor("missing-variable"),
    errors: contract.map(({ message }) => message),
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

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const themes = await inspectThemes();
  const errors = themes.flatMap(({ sourceFile, report }) =>
    report.errors.map((error) => `${path.basename(sourceFile)}: ${error}`),
  );
  if (errors.length > 0) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
  } else {
    const requiredCount = densityThemeVariables.filter(
      ({ fallbackTo, initialValue }) =>
        !fallbackTo && initialValue === undefined,
    ).length;
    console.log(
      `Verified ${requiredCount} required appearance values in ${themes.length} themes.`,
    );
  }
}
