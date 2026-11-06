import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "vitest";
import {
  densityThemeContrastPairs,
  densityThemeVariableNames,
  densityThemeVariables,
  densityThemes,
} from "../../src/theme/index.mjs";
import { renderThemeDeclarations } from "./generate-types.mjs";

test("theme catalog owns only unique public appearance values with editor metadata", () => {
  assert.equal(
    new Set(densityThemeVariableNames).size,
    densityThemeVariables.length,
  );
  assert.equal(densityThemeVariables.length, 472);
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
  assert.equal(densityThemeContrastPairs.length, 37);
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
    Array.from({ length: 7 }, (_, index) => `--dn-color-depth-${index + 1}`),
  );
  assert.ok(
    !densityThemeContrastPairs.some(({ foreground }) =>
      foreground.includes("disabled"),
    ),
  );
});

test("built-in theme metadata and generated declarations stay consistent", async () => {
  assert.equal(densityThemes.length, 8);
  const actual = await readFile(
    new URL("../../src/theme/index.d.ts", import.meta.url),
    "utf8",
  );
  assert.equal(actual, renderThemeDeclarations());
});
