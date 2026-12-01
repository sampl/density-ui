import { readFile } from "node:fs/promises";
import { densityThemes } from "../../src/theme/index.mjs";
import { validateTheme } from "../../src/theme/validate.mjs";

const moduleId = "virtual:density-theme-color-declarations";
const resolvedId = `\0${moduleId}`;

export function themeColorDeclarations() {
  return {
    name: "density-theme-color-declarations",
    resolveId(id) {
      if (id === moduleId) return resolvedId;
    },
    async load(id) {
      if (id !== resolvedId) return;
      const declarations = await Promise.all(
        densityThemes.map(async ({ id: theme }) => {
          const file = new URL(
            `../../src/theme/themes/${theme}.css`,
            import.meta.url,
          );
          this.addWatchFile(file.pathname);
          const source = await readFile(file, "utf8");
          const report = validateTheme(source, { from: file.pathname, theme });
          if (!report.valid || !report.themes.some(({ id }) => id === theme))
            return [];
          return [
            [
              theme,
              report.findings
                .filter(({ code }) => code === "missing-override")
                .map(({ variables }) => variables[0]),
            ],
          ];
        }),
      );
      return `export default ${JSON.stringify(Object.fromEntries(declarations.flat()))};`;
    },
  };
}
