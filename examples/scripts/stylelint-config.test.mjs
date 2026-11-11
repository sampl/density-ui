// cspell:ignore descriptionless

import assert from "node:assert/strict";
import { resolve } from "node:path";
import stylelint from "stylelint";
import { test } from "vitest";

async function lintExampleCss(code, file = "src/apps/map.css") {
  const { results } = await stylelint.lint({
    code,
    codeFilename: resolve(file),
    configFile: resolve("stylelint.config.mjs"),
    quietDeprecationWarnings: true,
  });
  return results[0].warnings;
}

test("warns once per example style block, including nested rules and font faces", async () => {
  const warnings = await lintExampleCss(`
    .app { display: grid; gap: 1rem; }
    @media (width > 40rem) { .app { display: block; } }
    @font-face { font-family: Masthead; src: url("masthead.woff2"); }
  `);
  const customStyles = warnings.filter(
    ({ rule }) => rule === "examples/no-custom-styles",
  );

  assert.equal(customStyles.length, 3);
  assert(customStyles.every(({ severity }) => severity === "warning"));
});

test("keeps development browser styling outside the custom style rule", async () => {
  assert.deepEqual(
    await lintExampleCss(".preview { display: grid; }", "src/dev.css"),
    [],
  );
});

test("only allows documented line suppressions", async () => {
  const warnings = await lintExampleCss(`
    /* stylelint-disable-next-line examples/no-custom-styles -- The map viewport uses a fixed aspect ratio. */
    .map { aspect-ratio: 4 / 3; }
    /* stylelint-disable-next-line examples/no-custom-styles */
    .panel { display: grid; }
    /* stylelint-disable examples/no-custom-styles -- These styles are custom. */
    .label { position: absolute; }
    /* stylelint-enable examples/no-custom-styles */
  `);

  assert.deepEqual(warnings.map(({ rule }) => rule).sort(), [
    "--report-descriptionless-disables",
    "comment-word-disallowed-list",
  ]);
});
