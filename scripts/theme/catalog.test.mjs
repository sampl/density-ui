import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { convert } from "@asamuzakjp/css-color";
import postcss from "postcss";
import { test } from "vitest";
import {
  densityDerivedPaletteVariableNames,
  densityThemeContrastPairs,
  densityThemeVariableNames,
  densityThemeVariables,
  densityThemes,
} from "../../src/theme/index.mjs";
import { validateTheme } from "../../src/theme/validate.mjs";
import { readDepthColorReference } from "../../src/theme/depths.mjs";
import { renderThemeDeclarations } from "./generate-types.mjs";

const stripeFallbacks = new Map([
  [-2, -1],
  [-1, 0],
  [0, -1],
  [1, 0],
  [2, 1],
]);

test("theme catalog owns only unique public appearance values with editor metadata", () => {
  assert.equal(
    new Set(densityThemeVariableNames).size,
    densityThemeVariables.length,
  );
  assert.equal(densityThemeVariables.length, 206);
  assert.ok(Object.isFrozen(densityThemeVariables));
  for (const variable of densityThemeVariables) {
    assert.equal(variable.visibility, "public");
    assert.ok(variable.description && variable.category);
    assert.ok(Object.isFrozen(variable));
    assert.ok(
      ["color", "length", "number", "font-family", "shadow"].includes(
        variable.valueType,
      ),
    );
  }
  assert.equal(
    densityThemeVariables.find(({ name }) => name === "--dn-color-text")
      .valueType,
    "color",
  );
  assert.equal(
    densityThemeVariables.find(({ name }) => name === "--dn-padding-factor")
      .valueType,
    "number",
  );
  assert.ok(!densityThemeVariableNames.includes("--dn-color-text-current"));
});

test("derived palette colors are separate from theme appearance inputs", () => {
  assert.ok(Object.isFrozen(densityDerivedPaletteVariableNames));
  assert.equal(new Set(densityDerivedPaletteVariableNames).size, 20);
  for (const name of densityDerivedPaletteVariableNames)
    assert.ok(!densityThemeVariableNames.includes(name));
});

test("contrast relationships use known colors and explicitly cover the baseline", () => {
  const colors = new Set(
    densityThemeVariables
      .filter(({ valueType }) => valueType === "color")
      .map(({ name }) => name),
  );
  assert.equal(
    new Set(densityThemeContrastPairs.map(({ id }) => id)).size,
    densityThemeContrastPairs.length,
  );
  assert.equal(densityThemeContrastPairs.length, 26);
  for (const pair of densityThemeContrastPairs) {
    assert.ok(Object.isFrozen(pair));
    assert.ok(colors.has(pair.foreground));
    assert.ok(colors.has(pair.background));
    if (pair.backdrop) assert.ok(colors.has(pair.backdrop));
    assert.equal(
      pair.minimum,
      pair.foreground === "--dn-color-focus" ? 3 : 4.5,
    );
  }
  assert.deepEqual(
    densityThemeContrastPairs
      .filter(({ foreground }) => foreground === "--dn-color-text-tertiary")
      .map(({ background }) => background),
    [-2, -1, 0, 1, 2].map((depth) => `--dn-color-depth-${depth}`),
  );
  assert.ok(
    !densityThemeContrastPairs.some(({ foreground }) =>
      foreground.includes("disabled"),
    ),
  );
});

test.each(
  densityThemes.flatMap(({ id, colorModes }) =>
    colorModes.map((mode) => [id, mode]),
  ),
)("%s provides readable depth and stripes in %s mode", async (id, mode) => {
  const from = new URL(`../../src/theme/themes/${id}.css`, import.meta.url);
  const css = await readFile(from, "utf8");
  assert.deepEqual(
    validateTheme(css, { mode, theme: id, from: from.pathname }).findings,
    [],
  );

  const tokens = new Map();
  postcss.parse(css).walkRules((rule) => {
    if (mode === "light" && rule.selector.includes('data-dn-color-mode="dark"'))
      return;
    rule.walkDecls(({ prop, value }) => tokens.set(prop, value));
  });
  const resolveColor = (name) => {
    const value = tokens.get(name);
    assert.ok(value, `Missing depth color ${name}`);
    const alias = readDepthColorReference(value);
    return alias ? resolveColor(alias) : convert.colorToRgb(value);
  };
  const depthColors = new Set(
    [...stripeFallbacks.keys()].map((depth) =>
      resolveColor(`--dn-color-depth-${depth}`).join(),
    ),
  );
  for (const [depth, fallback] of stripeFallbacks) {
    const override = tokens.get(`--dn-color-depth-stripe-${depth}`);
    assert.ok(override, `Depth ${depth} must define or reset its stripe`);
    const stripe =
      override === "initial" ? `var(--dn-color-depth-${fallback})` : override;
    const alias = readDepthColorReference(stripe);
    assert.ok(alias, `Depth ${depth} stripe must reference a depth color`);
    if (depthColors.size > 1)
      assert.notDeepEqual(
        resolveColor(alias),
        resolveColor(`--dn-color-depth-${depth}`),
        `Depth ${depth} stripe must differ from its surface`,
      );
  }
});

test("built-in theme metadata and generated declarations stay consistent", async () => {
  assert.equal(densityThemes.length, 9);
  const actual = await readFile(
    new URL("../../src/theme/index.d.ts", import.meta.url),
    "utf8",
  );
  assert.equal(actual, renderThemeDeclarations());
});
