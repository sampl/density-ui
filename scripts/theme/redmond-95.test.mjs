import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { densityThemes } from "../../src/theme/index.mjs";
import { validateTheme } from "../../src/theme/validate.mjs";
import { contrastRatio } from "../../src/theme/contrast.mjs";

// cspell:ignore Tahoma
const id = "density-redmond-95";
const css = await readFile(
  new URL(`../../src/theme/themes/${id}.css`, import.meta.url),
  "utf8",
);
const colors = new Map(
  [...css.matchAll(/(--dn-color-[a-z0-9-]+):\s*(#[a-f0-9]{6});/g)].map(
    ([, name, value]) => [name, value],
  ),
);
const rgba = (hex) =>
  [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16)).concat(1);

describe("Redmond 95", () => {
  it("provides one complete, readable light appearance", () => {
    const report = validateTheme(css, { theme: id });
    expect(report.themes).toEqual([{ id, appearances: ["light"] }]);
    expect(report.findings).toEqual([]);
    expect(validateTheme(css, { theme: id, mode: "light" }).findings).toEqual(
      [],
    );
    expect(
      validateTheme(css, { theme: id, mode: "dark" }).findings.some(
        ({ code }) => code === "missing-variable",
      ),
    ).toBe(true);
  });

  it("keeps classic gray controls, square corners, and navy focus", () => {
    expect(css).toContain("--dn-color-depth-0: #c0c0c0;");
    expect(css).toContain(
      "--dn-color-clickable-primary-normal-background: #c0c0c0;",
    );
    expect(css).toContain(
      "--dn-color-clickable-primary-normal-foreground: #000000;",
    );
    expect(css).toContain(
      "--dn-color-clickable-primary-selected-background: #b0b0b0;",
    );
    expect(css).toContain("--dn-color-focus: #000080;");
    expect(css).toContain(
      "--dn-color-typable-primary-normal-background: #ffffff;",
    );
    expect(css).toContain('"MS Sans Serif", Tahoma, Arial, sans-serif');
    expect(css).toContain("--dn-radius-sm: 0px;");
    expect(css).toContain("--dn-radius-full: 9999px;");
    expect(css).not.toContain(":root");
    expect(css).not.toContain('data-dn-color-mode="dark"');
  });

  it("keeps selected neutral controls readable with gray backgrounds and black text", () => {
    const selectedBackgrounds = [...colors].filter(([name]) =>
      /-selected(?:-active)?-background$/.test(name),
    );
    expect(selectedBackgrounds).toHaveLength(8);
    for (const [name, background] of selectedBackgrounds) {
      const foreground = colors.get(name.replace(/background$/, "foreground"));
      expect(foreground).toBe("#000000");
      expect(background).toBe(
        name.includes("selected-active") ? "#a8a8a8" : "#b0b0b0",
      );
      expect(
        contrastRatio(rgba(foreground), rgba(background)),
      ).toBeGreaterThanOrEqual(4.5);
    }

    // Select shares the active surface instead of each emphasis's selected fill.
    for (const emphasis of ["primary", "secondary", "outline", "ghost"]) {
      const foreground = colors.get(
        `--dn-color-clickable-${emphasis}-selected-foreground`,
      );
      expect(
        contrastRatio(
          rgba(foreground),
          rgba(colors.get("--dn-color-surface-active")),
        ),
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("advertises light-only support with immutable metadata", () => {
    const theme = densityThemes.find((entry) => entry.id === id);
    expect(theme).toEqual({ id, name: "Redmond 95", colorModes: ["light"] });
    expect(Object.isFrozen(theme.colorModes)).toBe(true);
    for (const entry of densityThemes.filter((entry) => entry.id !== id)) {
      expect(entry.colorModes).toEqual(["light", "dark"]);
    }
  });

  it("exports a standalone stylesheet and includes it in the theme bundle", async () => {
    const manifest = JSON.parse(
      await readFile(new URL("../../package.json", import.meta.url), "utf8"),
    );
    const bundle = await readFile(
      new URL("../../src/theme/themes.css", import.meta.url),
      "utf8",
    );
    expect(manifest.exports[`./themes/${id}.css`]).toBe(
      `./dist/themes/${id}.css`,
    );
    expect(bundle).toContain(`@import "./themes/${id}.css";`);
  });
});
