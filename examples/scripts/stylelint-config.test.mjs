// cspell:ignore descriptionless

import assert from "node:assert/strict";
import { resolve } from "node:path";
import stylelint from "stylelint";
import { test } from "vitest";

async function lintExampleCss(
  code,
  file = "src/apps/map.css",
  config = "stylelint.config.mjs",
) {
  const { results } = await stylelint.lint({
    code,
    codeFilename: resolve(file),
    configFile: resolve(config),
    quietDeprecationWarnings: true,
  });
  return results[0].warnings;
}

test("errors once per example style block, including nested rules and font faces", async () => {
  const warnings = await lintExampleCss(`
    .app { display: grid; gap: 1rem; }
    @media (width > 40rem) { .app { display: block; } }
    @font-face { font-family: Masthead; src: url("masthead.woff2"); }
  `);
  const customStyles = warnings.filter(
    ({ rule }) => rule === "examples/no-custom-styles",
  );

  assert.equal(customStyles.length, 3);
  assert(customStyles.every(({ severity }) => severity === "error"));
});

test("reports literal colors and font sizes alongside custom style errors", async () => {
  const warnings = await lintExampleCss(`
    .app {
      color: #123456;
      font-size: 14px;
    }
  `);
  const tokenWarnings = warnings.filter(
    ({ rule }) => rule === "density/no-rogue-tokens",
  );

  assert(warnings.some(({ rule }) => rule === "examples/no-custom-styles"));
  assert.equal(tokenWarnings.length, 2);
  assert.match(tokenWarnings[0].text, /literal color/u);
  assert.match(tokenWarnings[1].text, /literal font size/u);
  assert(tokenWarnings.every(({ severity }) => severity === "error"));
});

test("allows Density token references and local runtime custom properties", async () => {
  const warnings = await lintExampleCss(`
    .app {
      --app-pane-width: 20rem;
      inline-size: var(--app-pane-width);
      color: var(--dn-color-success);
    }
  `);

  assert.deepEqual(
    warnings.map(({ rule }) => rule),
    ["examples/no-custom-styles"],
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
  assert(warnings.every(({ severity }) => severity === "error"));
});

test("audit warns for documented exceptions and unsuppressed styles", async () => {
  const warnings = await lintExampleCss(
    `
    /* stylelint-disable-next-line examples/no-custom-styles -- The map viewport needs an app-specific frame. */
    .map { aspect-ratio: 4 / 3; }
    .panel { color: #123456; font-size: 14px; }
  `,
    "src/apps/map.css",
    "stylelint.audit.config.mjs",
  );

  assert.equal(warnings.length, 4);
  assert.equal(
    warnings.filter(({ rule }) => rule === "examples/no-custom-styles").length,
    2,
  );
  assert(warnings.every(({ severity }) => severity === "warning"));
});

test.each(["stylelint.config.mjs", "stylelint.audit.config.mjs"])(
  "%s rejects unexplained and unnecessary suppressions",
  async (config) => {
    const warnings = await lintExampleCss(
      `
      /* stylelint-disable-next-line examples/no-custom-styles */
      .map { aspect-ratio: 4 / 3; }
      /* stylelint-disable-next-line density/no-rogue-tokens -- This token reference needs no exception. */
      .panel { color: var(--dn-color-success); }
    `,
      "src/apps/map.css",
      config,
    );
    for (const rule of [
      "--report-descriptionless-disables",
      "--report-needless-disables",
    ]) {
      assert(
        warnings.some(
          (warning) => warning.rule === rule && warning.severity === "error",
        ),
      );
    }
  },
);

test("limits a documented suppression to its targeted rule and line", async () => {
  const warnings = await lintExampleCss(`
    /* stylelint-disable-next-line examples/no-custom-styles -- The map viewport needs an app-specific frame. */
    .map { color: #123456; }
    .panel { display: grid; }
  `);

  assert.deepEqual(
    warnings.map(({ rule, line }) => [rule, line]),
    [
      ["density/no-rogue-tokens", 3],
      ["examples/no-custom-styles", 4],
    ],
  );
});
