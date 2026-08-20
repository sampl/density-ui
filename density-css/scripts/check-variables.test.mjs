/* These tests protect the Density CSS variable registry and stylesheet contract. */
/* They ensure public theme values remain isolated from internal implementation aliases. */
/* Source assertions cover the inheritable size context consumed by presentations. */

import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import stylelint from "stylelint";
import {
  inspectThemeVariables,
  inspectVariables,
  validateVariables,
} from "./check-variables.mjs";
import densityStylelintRule from "../stylelint-density-colors.mjs";

const variable = (name) => ({
  name,
  category: "Test",
  description: "Test variable.",
  owner: "test.css",
  visibility: "public",
});

// Creates an isolated CSS source directory and cleans it up after the assertion.
const withCss = async (source, variables, callback) => {
  const directory = await mkdtemp(
    path.join(os.tmpdir(), "density-css-variables-"),
  );
  try {
    await writeFile(path.join(directory, "test.css"), source);
    await callback({ sourceDirectory: directory, variables });
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
};

test("reports definition-only variables without failing validation", async () => {
  await withCss(
    ":root { --dn-external: green; }",
    [variable("--dn-external")],
    async (options) => {
      const report = await validateVariables(options);
      assert.deepEqual(report.errors, []);
      assert.deepEqual(
        report.definitionOnly.map(({ name }) => name),
        ["--dn-external"],
      );
    },
  );
});

test("theme registry exactly matches theme.css declarations", async () => {
  const report = await inspectThemeVariables();

  assert.deepEqual(report.undocumentedDeclarations, []);
  assert.deepEqual(report.imaginaryVariables, []);
});

test("themes expose a destructive color and buttons scope its use", async () => {
  const [theme, button] = await Promise.all([
    readFile(new URL("../src/theme.css", import.meta.url), "utf8"),
    readFile(
      new URL("../src/presentation-button.css", import.meta.url),
      "utf8",
    ),
  ]);

  assert.equal((theme.match(/--dn-color-destructive:/g) ?? []).length, 2);
  assert.match(theme, /--dn-color-destructive: #dc2626;/);
  assert.match(theme, /--dn-color-destructive: #f87171;/);
  const destructiveStart = button.indexOf(
    ':where([data-dn-presentation="button"][data-dn-destructive])',
  );
  const destructiveEnd = button.indexOf("\n}", destructiveStart);
  const destructive = button.slice(destructiveStart, destructiveEnd);

  assert.ok(destructiveStart >= 0, "defines a destructive button scope");
  for (const state of [
    "",
    "active-",
    "disabled-",
    "focus-",
    "hover-",
    "selected-",
    "selected-active-",
  ]) {
    assert.match(
      destructive,
      new RegExp(
        `--dn-button-${state}background: var\\(--dn-color-destructive\\)`,
      ),
    );
  }
  assert.match(
    button,
    /\[data-dn-destructive\]\[data-dn-emphasis="outline"\][\s\S]*--dn-button-background: transparent;[\s\S]*--dn-button-border: var\(--dn-color-destructive\)/,
  );
  assert.match(
    button,
    /\[data-dn-destructive\]\[data-dn-emphasis\^="ghost"\][\s\S]*--dn-button-background: transparent;[\s\S]*--dn-button-border: transparent;/,
  );
  assert.match(
    button,
    /\[data-dn-presentation="button"\]\[data-dn-destructive\][\s\S]*--dn-button-disabled-background: var\(--dn-color-destructive\)/,
  );
  assert.doesNotMatch(button, /:where\(\[data-dn-destructive\]\) \{/);
});

test("rejects rogue, undocumented, imaginary, and unresolved variables", async () => {
  await withCss(
    ":root { --rogue: red; --dn-undocumented: blue; } .example { color: var(--dn-missing); }",
    [variable("--dn-imaginary")],
    async (options) => {
      const report = await inspectVariables(options);
      assert.deepEqual(report.rogueProperties, ["--rogue"]);
      assert.deepEqual(report.undocumentedDeclarations, ["--dn-undocumented"]);
      assert.deepEqual(report.imaginaryVariables, ["--dn-imaginary"]);
      assert.deepEqual(report.undefinedReferences, ["--dn-missing"]);
    },
  );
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

test("size scopes provide inherited current and step-down context", async () => {
  const source = await readFile(
    new URL("../src/internal.css", import.meta.url),
    "utf8",
  );
  const sizeSteps = [
    ["2xs", "2xs"],
    ["xs", "2xs"],
    ["sm", "xs"],
    ["md", "sm"],
    ["lg", "md"],
    ["xl", "lg"],
    ["2xl", "xl"],
    ["3xl", "2xl"],
  ];

  for (const [size, stepDown] of sizeSteps) {
    const selector = `:where([data-dn-size="${size}"])`;
    const start = source.indexOf(selector);
    const end = source.indexOf("\n}", start);
    const scope = source.slice(start, end);

    assert.ok(start >= 0, `defines a ${size} scope`);
    assert.match(
      scope,
      new RegExp(`--dn-size-current-font: var\\(--dn-size-${size}-font\\)`),
    );
    assert.match(
      scope,
      new RegExp(
        `--dn-size-step-down-font: var\\(--dn-size-${stepDown}-font\\)`,
      ),
    );
    assert.match(scope, /--dn-size-current-height:/);
    assert.match(scope, /--dn-size-current-gap:/);
  }
});

test("surface utilities expose every public border, radius, and shadow value", async () => {
  const [contract, internal, theme] = await Promise.all([
    readFile(new URL("../contract.ts", import.meta.url), "utf8"),
    readFile(new URL("../src/internal.css", import.meta.url), "utf8"),
    readFile(new URL("../src/theme.css", import.meta.url), "utf8"),
  ]);
  const radiusValues = [
    "none",
    "2xs",
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
    "2xl",
    "3xl",
    "full",
  ];
  const shadowValues = [
    "none",
    "2xs",
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
    "2xl",
    "3xl",
  ];

  assert.match(contract, /export const densityBorders = \["none", "border"\]/);
  assert.match(contract, /export type DensityBorder/);
  assert.match(contract, /export type DensityRadius/);
  assert.match(contract, /export type DensityShadow/);
  for (const value of ["none", "border"])
    assert.match(internal, new RegExp(`data-dn-border="${value}"`));
  for (const value of radiusValues) {
    assert.match(internal, new RegExp(`data-dn-radius="${value}"`));
    if (value !== "none")
      assert.match(theme, new RegExp(`--dn-radius-${value}:`));
  }
  for (const value of shadowValues) {
    assert.match(internal, new RegExp(`data-dn-shadow="${value}"`));
    if (value !== "none")
      assert.match(theme, new RegExp(`--dn-shadow-${value}:`));
  }
  assert.match(
    internal,
    /:where\(\[data-dn-border="border"\]\) \{\n  outline: 1px solid var\(--dn-color-border\);/,
  );
  assert.match(internal, /--dn-radius-sm\);/);
});

test("presentation styles consume inherited size and emphasis context", async () => {
  const sourceDirectory = new URL("../src/", import.meta.url);
  const [button, content, input, label, number, pill] = await Promise.all(
    [
      "presentation-button.css",
      "presentation-content.css",
      "presentation-input.css",
      "presentation-label.css",
      "presentation-number.css",
      "presentation-pill.css",
    ].map((file) => readFile(new URL(file, sourceDirectory), "utf8")),
  );

  assert.match(button, /:where\(\[data-dn-emphasis="primary"\]\)/);
  assert.doesNotMatch(button, /\[data-dn-emphasis="ghost"\]/);
  assert.doesNotMatch(input, /\[data-dn-emphasis="ghost"\]/);
  assert.doesNotMatch(pill, /\[data-dn-emphasis="ghost"\]/);
  assert.match(button, /\[data-dn-emphasis="ghost-secondary"\]/);
  assert.match(button, /--dn-color-text-secondary/);
  assert.match(button, /\[data-dn-emphasis="ghost-tertiary"\]/);
  assert.match(button, /--dn-color-text-tertiary/);
  assert.doesNotMatch(button, /:root \{/);
  assert.match(
    button,
    /--dn-button-background,\s*var\(--dn-color-button-secondary-normal-background\)/,
  );
  assert.match(button, /--dn-color-button-secondary-hover-background/);
  assert.match(content, /--dn-size-current-font/);
  assert.match(label, /--dn-size-current-font/);
  assert.match(number, /--dn-size-current-font/);
  assert.match(
    number,
    /color: var\(--dn-emphasis-label-color, var\(--dn-color-text\)\)/,
  );
  assert.match(pill, /--dn-size-current-font/);
  assert.match(button, /--dn-size-current-height/);
  assert.match(button, /--dn-size-current-font/);
  assert.match(input, /--dn-size-current-height/);
  assert.match(input, /--dn-emphasis-input-background/);
  assert.match(input, /--dn-emphasis-input-color/);
  assert.match(pill, /--dn-emphasis-pill-background/);
});
