import { readFile } from "node:fs/promises";
import postcss from "postcss";
import { describe, expect, it } from "vitest";
import {
  densityThemeVariables,
  densityThemes,
} from "../../../src/theme/index.mjs";
import { validateTheme } from "../../../src/theme/validate.mjs";

const legacy = await readFile(
  new URL("../../../src/theme/themes/density-modern-dark.css", import.meta.url),
  "utf8",
);
const themed = (values) =>
  `${legacy}\n:where([data-dn-theme="density-modern-dark"]) {\n${Object.entries(
    values,
  )
    .map(([name, value]) => `${name}: ${value};`)
    .join("\n")}\n}`;

describe("surface effect contract", () => {
  it("adds optional image, edge, and elevation channels without changing legacy palettes", () => {
    const effects = densityThemeVariables.filter(
      ({ categoryPath }) =>
        categoryPath[0] === "effects" && categoryPath.length === 3,
    );
    expect(effects).toHaveLength(51);
    expect(
      effects.every(
        ({ fallbackTo, initialValue }) => fallbackTo || initialValue,
      ),
    ).toBe(true);
    expect(validateTheme(legacy).valid).toBe(true);
    expect(
      validateTheme(legacy).findings.some(
        ({ code }) => code === "missing-variable",
      ),
    ).toBe(false);
  });

  it("accepts gradients, inset lists, zero shadows, and local state fallbacks", () => {
    const report = validateTheme(
      themed({
        "--dn-background-image-depth--1":
          "linear-gradient(to bottom, rgb(0 0 0 / 8%), transparent)",
        "--dn-shadow-depth--1-edge":
          "inset 0 1px 3px rgb(0 0 0 / 30%), 0 1px 0 rgb(255 255 255 / 10%)",
        "--dn-shadow-depth--1-elevation": "0 0 0 0 transparent",
        "--dn-shadow-clickable-normal-edge":
          "inset 0 1px 0 rgb(255 255 255 / 12%)",
      }),
    );
    expect(report.valid).toBe(true);
    expect(
      report.findings.filter(({ variables }) =>
        variables.some(
          (name) =>
            name.includes("image") ||
            name.includes("-edge") ||
            name.includes("-elevation"),
        ),
      ),
    ).toEqual([]);
  });

  it.each([
    ["--dn-background-image-depth-0", "4px"],
    ["--dn-shadow-depth-0-edge", "none"],
    ["--dn-shadow-typable-normal-edge", "inset 2px"],
  ])("rejects invalid composable value %s=%s", (name, value) => {
    expect(validateTheme(themed({ [name]: value })).findings).toContainEqual(
      expect.objectContaining({ code: "invalid-value", variables: [name] }),
    );
  });

  it("explains why layered palettes cannot use a literal none size shadow", () => {
    const report = validateTheme(
      themed({
        "--dn-shadow-depth-0-edge": "inset 0 1px 0 white",
        "--dn-shadow-sm": "none",
      }),
    );
    expect(report.findings).toContainEqual(
      expect.objectContaining({
        code: "invalid-value",
        variables: ["--dn-shadow-sm"],
        message: expect.stringContaining("transparent"),
      }),
    );
    expect(validateTheme(themed({ "--dn-shadow-sm": "none" })).valid).toBe(
      true,
    );
  });

  it.each([
    ["density-studio-light", "light"],
    ["density-studio-dark", "dark"],
    ["density-sculpted-dark", "dark"],
  ])("ships the complete dimensional palette %s", async (id, colorMode) => {
    expect(densityThemes).toContainEqual({
      id,
      name: expect.any(String),
      colorMode,
      draft: true,
    });
    const css = await readFile(
      new URL(`../../../src/theme/themes/${id}.css`, import.meta.url),
      "utf8",
    );
    const report = validateTheme(css, { theme: id });
    expect(
      report.findings.filter(({ severity }) => severity === "error"),
    ).toEqual([]);
    expect(css).toContain("--dn-background-image-depth-0:");
    expect(css).toContain("--dn-shadow-depth--1-edge:");
    expect(css).toContain("--dn-shadow-clickable-active-edge:");
    expect(css).toContain("--dn-shadow-typable-normal-edge:");
    expect(css).not.toContain("@import");
    const tokens = new Map();
    postcss.parse(css).walkDecls(({ prop, value }) => tokens.set(prop, value));
    function image(name) {
      const token = densityThemeVariables.find(
        (variable) => variable.name === name,
      );
      return (
        tokens.get(name) ??
        (token.fallbackTo ? image(token.fallbackTo) : token.initialValue)
      );
    }
    for (const depth of [-3, -2, -1, 0, 1, 2, 3])
      expect(image(`--dn-background-image-depth-${depth}`)).toBe("none");
    for (const state of ["normal", "focus", "disabled"])
      expect(image(`--dn-background-image-typable-${state}`)).toBe("none");
    for (const state of [
      "normal",
      "hover",
      "focus",
      "active",
      "selected",
      "selected-active",
    ])
      expect(image(`--dn-background-image-clickable-${state}`)).toContain(
        "linear-gradient(",
      );
    expect(image("--dn-background-image-clickable-disabled")).toBe("none");
  });
});
