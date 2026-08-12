import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import stylelint from "stylelint";
import { inspectVariables, validateVariables } from "./check-variables.mjs";
import densityStylelintRule from "../stylelint-density-colors.mjs";

const variable = (name) => ({ name, category: "Test", description: "Test variable.", owner: "test.css", visibility: "public" });

const withCss = async (source, variables, callback) => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "density-css-variables-"));
  try {
    await writeFile(path.join(directory, "test.css"), source);
    await callback({ sourceDirectory: directory, variables });
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
};

test("reports definition-only variables without failing validation", async () => {
  await withCss(":root { --dn-external: green; }", [variable("--dn-external")], async (options) => {
    const report = await validateVariables(options);
    assert.deepEqual(report.errors, []);
    assert.deepEqual(report.definitionOnly.map(({ name }) => name), ["--dn-external"]);
  });
});

test("rejects rogue, undocumented, imaginary, and unresolved variables", async () => {
  await withCss(":root { --rogue: red; --dn-undocumented: blue; } .example { color: var(--dn-missing); }", [variable("--dn-imaginary")], async (options) => {
    const report = await inspectVariables(options);
    assert.deepEqual(report.rogueProperties, ["--rogue"]);
    assert.deepEqual(report.undocumentedDeclarations, ["--dn-undocumented"]);
    assert.deepEqual(report.imaginaryVariables, ["--dn-imaginary"]);
    assert.deepEqual(report.undefinedReferences, ["--dn-missing"]);
  });
});

test("Stylelint rejects unknown and non-Density custom properties", async () => {
  const result = await stylelint.lint({
    code: ":root { --rogue: red; --dn-imaginary: blue; } .example { color: var(--dn-missing); }",
    config: {
      plugins: [densityStylelintRule],
      rules: { "density/no-rogue-tokens": true },
    },
  });

  assert.match(result.report, /--rogue/);
  assert.match(result.report, /--dn-imaginary/);
  assert.match(result.report, /--dn-missing/);
});
