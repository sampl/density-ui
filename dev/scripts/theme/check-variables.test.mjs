import assert from "node:assert/strict";
import path from "node:path";
import { test } from "vitest";
import { densityThemes } from "../../../src/theme/index.mjs";
import { inspectThemes } from "./check-variables.mjs";

test("every built-in appearance exactly matches the theme catalog", async () => {
  const themes = await inspectThemes();
  assert.deepEqual(
    themes.map(({ sourceFile }) => path.basename(sourceFile, ".css")).sort(),
    densityThemes.map(({ id }) => id).sort(),
  );
  for (const { report } of themes) {
    assert.deepEqual(report.undocumentedDeclarations, []);
    assert.deepEqual(report.imaginaryVariables, []);
    assert.deepEqual(report.errors, []);
  }
});
