/* These tests protect the Density CSS variable registry and stylesheet contract. */
/* They ensure public theme values remain isolated from internal implementation aliases. */
/* Source assertions cover the inheritable size context consumed by components. */

import assert from "node:assert/strict";
import { test } from "vitest";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import stylelint from "stylelint";
import { inspectVariables, validateVariables } from "./check-variables.mjs";
import densityStylelintRule from "../../src/core/tooling/stylelint-density-colors.mjs";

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
    path.join(os.tmpdir(), "density-core-variables-"),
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

test("themes author named palettes and semantic aliases share their roles", async () => {
  const [theme, internal, clickable] = await Promise.all([
    readFile(
      new URL("../../src/theme/themes/density-modern.css", import.meta.url),
      "utf8",
    ),
    readFile(
      new URL("../../src/core/styles/internal.css", import.meta.url),
      "utf8",
    ),
    readFile(
      new URL("../../src/core/styles/clickable.css", import.meta.url),
      "utf8",
    ),
  ]);

  assert.equal((theme.match(/--dn-color-red:/g) ?? []).length, 2);
  assert.match(theme, /--dn-color-red: #e60000;/);
  assert.match(theme, /--dn-color-red: #ff5050;/);
  for (const [hue, alias] of [
    ["red", "destructive"],
    ["yellow", "warning"],
    ["green", "success"],
  ]) {
    assert.ok(
      internal.includes(
        `:where([data-dn-color="${hue}"], [data-dn-color="${alias}"]) {`,
      ),
      `${hue} and ${alias} use one palette scope`,
    );
  }
  for (const color of ["red", "yellow", "green"]) {
    for (const channel of ["background", "border", "foreground"]) {
      assert.equal(
        (theme.match(new RegExp(`--dn-color-${color}-${channel}:`, "g")) ?? [])
          .length,
        2,
      );
      assert.match(
        internal,
        new RegExp(
          `--dn-color-current-${channel}:\\s*var\\(\\s*--dn-color-${color}-${channel}\\s*\\)`,
        ),
      );
    }

    for (const recipe of ["primary", "secondary", "outline", "ghost"]) {
      for (const channel of ["background", "border", "foreground"]) {
        const token = `--dn-color-clickable-${color}-${recipe}-normal-${channel}`;
        assert.match(
          theme,
          new RegExp(`${token}:`),
          `${token} is available to semantic surfaces`,
        );
        assert.match(
          internal,
          new RegExp(
            `data-dn-semantic-surface[^{}]*\\{[^}]*--dn-color-current-surface-${channel}:[^;]*var\\(\\s*--dn-color-current-clickable-${recipe}-normal-${channel}\\s*\\)`,
          ),
        );
      }
    }
  }

  for (const color of ["red", "yellow", "green"]) {
    for (const emphasis of ["primary", "secondary", "outline", "ghost"]) {
      for (const state of [
        "normal",
        "hover",
        "active",
        "focus",
        "disabled",
        "selected",
        "selected-active",
      ]) {
        for (const channel of ["background", "border", "foreground"]) {
          const token = `--dn-color-clickable-${color}-${emphasis}-${state}-${channel}`;
          assert.equal(
            (theme.match(new RegExp(`${token}:`, "g")) ?? []).length,
            2,
            `${token} is defined for both color modes`,
          );
          assert.match(
            internal,
            new RegExp(
              `--dn-color-current-clickable-${emphasis}-${state}-${channel}:\\s*var\\(\\s*${token}\\s*\\)`,
            ),
          );
          assert.match(
            clickable,
            new RegExp(
              `--dn-clickable-${state}-${channel}:[^;]*var\\(\\s*--dn-color-current-clickable-${emphasis}-${state}-${channel}\\s*[,)]`,
            ),
          );
        }
      }
    }
  }

  for (const color of ["red", "yellow", "green"]) {
    for (const state of [
      "normal",
      "hover",
      "active",
      "focus",
      "disabled",
      "selected",
      "selected-active",
    ]) {
      const outlineBackground = `--dn-color-clickable-${color}-outline-${state}-background`;
      const secondaryBackground = `--dn-color-clickable-${color}-secondary-${state}-background`;
      assert.equal(
        (
          theme.match(
            new RegExp(
              `${outlineBackground}:\\s*var\\(\\s*${secondaryBackground}\\s*\\)\\s*;`,
              "g",
            ),
          ) ?? []
        ).length,
        2,
        `${outlineBackground} reuses the secondary background in both color modes`,
      );
    }
  }

  assert.doesNotMatch(
    clickable,
    /--dn-clickable-normal-background: var\(--dn-color-current-foreground\)/,
  );
  assert.doesNotMatch(clickable, /data-dn-destructive/);
  assert.doesNotMatch(clickable, /data-dn-presentation/);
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

test("Stylelint accepts named hue references and rejects literal fallback colors", async () => {
  const result = await stylelint.lint({
    code: `
      .example {
        color: var(--dn-color-blue);
        background: var(--dn-color-purple, red);
        border-color: red;
      }
    `,
    config: {
      plugins: [densityStylelintRule],
      rules: { "density/no-rogue-tokens": true },
    },
  });

  const warnings = result.results[0].warnings;
  assert.equal(warnings.length, 2);
  for (const warning of warnings) {
    assert.match(warning.text, /Unexpected literal color "red"/);
  }
});

test("size scopes provide inherited native typography and step-down context", async () => {
  const source = await readFile(
    new URL("../../src/core/styles/internal.css", import.meta.url),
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
      /font-size: var\(--dn-size-current-font\);/,
      `${size} scopes materialize their inherited font size`,
    );
    assert.match(
      scope,
      /line-height: var\(--dn-size-current-line\);/,
      `${size} scopes materialize their inherited line height`,
    );
    assert.match(
      scope,
      new RegExp(
        `--dn-size-step-down-font: var\\(--dn-size-${stepDown}-font\\)`,
      ),
    );
    assert.match(
      scope,
      new RegExp(
        `--dn-size-step-down-line: var\\(--dn-size-${stepDown}-line\\)`,
      ),
    );
    assert.match(scope, /--dn-size-current-height:/);
    assert.match(scope, /--dn-size-current-gap:/);
  }
});

test("font-family scopes materialize native inherited font families", async () => {
  const source = await readFile(
    new URL("../../src/core/styles/internal.css", import.meta.url),
    "utf8",
  );

  for (const [family, token] of [
    ["default", "--dn-font-family"],
    ["mono", "--dn-font-family-mono"],
  ]) {
    const selector = `:where([data-dn-font-family="${family}"])`;
    const start = source.indexOf(selector);
    const end = source.indexOf("\n}", start);
    const scope = source.slice(start, end);

    assert.ok(start >= 0, `defines a ${family} font-family scope`);
    assert.match(
      scope,
      new RegExp(`font-family: var\\(${token}\\);`),
      `${family} scopes materialize their inherited font family`,
    );
  }
});

test("signed depths paint absolute surfaces and expose a scoped stripe", async () => {
  const source = await readFile(
    new URL("../../src/core/styles/internal.css", import.meta.url),
    "utf8",
  );

  assert.match(
    source,
    /:where\(:root, \[data-dn-theme\], \[data-dn-color-mode\]\)\s*\{\s*--dn-color-depth-adjacent: var\(\s*--dn-color-depth-stripe-0,\s*var\(--dn-color-depth--1\)/,
  );

  for (const [depth, adjacentDepth] of [
    [-2, -1],
    [-1, 0],
    [0, -1],
    [1, 0],
    [2, 1],
  ]) {
    assert.ok(source.includes(`--dn-color-depth-stripe-${depth}: initial;`));
    const selector = `:where([data-dn-depth="${depth}"])`;
    const start = source.indexOf(selector);
    const end = source.indexOf("\n}", start);
    const scope = source.slice(start, end);

    assert.ok(start >= 0, `defines a depth ${depth} scope`);
    assert.ok(
      scope.includes(
        `--dn-color-depth-current: var(--dn-color-depth-${depth})`,
      ),
    );
    assert.match(
      scope,
      new RegExp(
        `--dn-color-depth-adjacent: var\\(\\s*--dn-color-depth-stripe-${depth},\\s*var\\(--dn-color-depth-${adjacentDepth}\\)`,
      ),
    );
  }

  assert.match(
    source,
    /:where\(\[data-dn-depth\]\)\s*\{[^}]*background: var\(--dn-color-depth-current\)/,
  );
});

test("size-aware components consume inherited typography, height, and padding", async () => {
  const [button, input, textarea, label] = await Promise.all([
    readFile(
      new URL("../../src/react/components/Button/Button.css", import.meta.url),
      "utf8",
    ),
    readFile(
      new URL("../../src/react/components/Input/Input.css", import.meta.url),
      "utf8",
    ),
    readFile(
      new URL(
        "../../src/react/components/Textarea/Textarea.css",
        import.meta.url,
      ),
      "utf8",
    ),
    readFile(
      new URL("../../src/react/components/Text/Text.css", import.meta.url),
      "utf8",
    ),
  ]);

  for (const source of [button, input, textarea, label]) {
    assert.match(source, /var\(--dn-size-current-font\)/);
    assert.match(source, /var\(--dn-size-current-line\)/);
  }

  assert.match(button, /height: var\(--dn-size-current-height\)/);
  assert.match(
    button,
    /padding:\s*0\s+calc\(\s*var\(--dn-size-current-height\)/,
  );
  assert.match(input, /height: var\(--dn-size-current-height\)/);
  assert.match(input, /padding:\s*calc\(\s*var\(--dn-size-current-height\)/);
  assert.match(textarea, /padding:\s*calc\(\s*var\(--dn-size-current-height\)/);
});

test("surface utilities expose every public border, radius, and shadow value", async () => {
  const [contract, internal, theme] = await Promise.all([
    readFile(new URL("../../src/core/index.ts", import.meta.url), "utf8"),
    readFile(
      new URL("../../src/core/styles/internal.css", import.meta.url),
      "utf8",
    ),
    readFile(
      new URL("../../src/theme/themes/density-modern.css", import.meta.url),
      "utf8",
    ),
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
    /:where\(\[data-dn-border="border"\]\)\s*\{\s*outline:\s*1px\s+solid\s+var\(--dn-color-border\);/,
  );
  assert.match(internal, /--dn-radius-sm\);/);
});

test("typables default to primary colors while preserving emphasis overrides", async () => {
  const sourceDirectory = new URL("../../src/core/styles/", import.meta.url);
  const [clickable, typable, theme] = await Promise.all(
    [
      "clickable.css",
      "typable.css",
      "../../theme/themes/density-modern.css",
    ].map((file) => readFile(new URL(file, sourceDirectory), "utf8")),
  );

  assert.match(clickable, /data-dn-clickable/);
  assert.match(clickable, /--dn-color-clickable-secondary-hover-background/);
  assert.match(clickable, /color: currentColor/);
  assert.match(clickable, /outline: 1px solid var\(--dn-color-focus\)/);
  assert.doesNotMatch(clickable, /box-shadow/);
  assert.match(typable, /data-dn-typable/);
  assert.match(typable, /--dn-color-typable-secondary-normal-background/);
  for (const state of ["normal", "focus", "disabled"]) {
    for (const channel of ["background", "border", "foreground"]) {
      if (state === "focus" && channel === "border") continue;
      assert.match(
        typable,
        new RegExp(
          `--dn-typable-${channel}:\\s*var\\(\\s*--dn-typable-${state}-${channel},\\s*var\\(--dn-color-typable-primary-${state}-${channel}\\)\\s*\\);`,
        ),
      );
    }
  }
  assert.match(
    typable,
    /--dn-typable-normal-background:[^;]*--dn-color-typable-primary-normal-background[^;]*var\(--dn-emphasis-primary-strength, 100%\)[^;]*--dn-color-typable-secondary-normal-background/,
  );
  assert.match(theme, /--dn-color-surface: #24282d;/);
  assert.match(theme, /--dn-color-border: #3a4047;/);
  for (const token of [
    "border-translucent",
    "skeleton-translucent",
    "surface-hover-translucent",
    "surface-selected-translucent",
  ]) {
    assert.match(theme, new RegExp(`--dn-color-${token}:`));
  }
  assert.match(
    typable,
    /:focus-visible\s*\{\s*outline:\s*1px\s+solid\s+var\(--dn-color-focus\);/,
  );
  assert.doesNotMatch(typable, /\[data-dn-typable[^\n]*\):focus \{/);
  assert.doesNotMatch(typable, /box-shadow/);
});

test("typable primary and secondary share borderless dark treatment and retain focus indicators", async () => {
  for (const themeName of ["modern", "acid"]) {
    const theme = await readFile(
      new URL(
        `../../src/theme/themes/density-${themeName}.css`,
        import.meta.url,
      ),
      "utf8",
    );
    const darkStart = theme.indexOf('[data-dn-color-mode="dark"]');
    assert.ok(darkStart > 0);
    const light = theme.slice(0, darkStart);
    const dark = theme.slice(darkStart);
    const token = (styles, emphasis, state, channel) => {
      const name = `--dn-color-typable-${emphasis}-${state}-${channel}`;
      const match = styles.match(new RegExp(`${name}:\\s*([^;]+);`));
      assert.ok(match, `expected ${themeName} ${name}`);
      return match[1].replace(/\s+/g, "");
    };

    assert.equal(
      token(light, "primary", "normal", "background"),
      "var(--dn-color-surface)",
    );
    assert.equal(
      token(light, "primary", "normal", "border"),
      "var(--dn-color-border-translucent)",
    );
    assert.equal(
      token(light, "secondary", "normal", "background"),
      "var(--dn-color-surface-hover)",
    );
    assert.equal(token(light, "secondary", "normal", "border"), "transparent");

    for (const emphasis of ["primary", "secondary"]) {
      for (const state of ["normal", "focus", "disabled"]) {
        assert.equal(
          token(dark, emphasis, state, "background"),
          "var(--dn-color-surface-hover)",
        );
        assert.equal(
          token(dark, emphasis, state, "border"),
          state === "focus" ? "var(--dn-color-focus)" : "transparent",
        );
        assert.equal(
          token(dark, emphasis, state, "foreground"),
          "var(--dn-color-text)",
        );
      }
      assert.equal(
        token(light, emphasis, "focus", "border"),
        "var(--dn-color-focus)",
      );
    }
  }
});

test("base ghost clickables use transparent depth-independent interaction overlays", async () => {
  const theme = await readFile(
    new URL("../../src/theme/themes/density-modern.css", import.meta.url),
    "utf8",
  );

  for (const [mode, hoverOverlay, selectedOverlay] of [
    ["light", "rgb(17 24 39 / 3%)", "rgb(17 24 39 / 6%)"],
    ["dark", "rgb(255 255 255 / 4%)", "rgb(255 255 255 / 8%)"],
  ]) {
    const modeStart =
      mode === "light"
        ? theme.indexOf(":root,")
        : theme.indexOf(':where([data-dn-color-mode="dark"])');
    const nextModeStart = theme.indexOf(
      ':where([data-dn-color-mode="dark"])',
      modeStart + 1,
    );
    const modeTheme = theme.slice(
      modeStart,
      nextModeStart === -1 ? undefined : nextModeStart,
    );

    assert.ok(
      modeTheme.includes(
        `--dn-color-surface-hover-translucent: ${hoverOverlay};`,
      ),
    );
    assert.ok(
      modeTheme.includes(
        `--dn-color-surface-selected-translucent: ${selectedOverlay};`,
      ),
    );
    assert.match(
      modeTheme,
      /--dn-color-clickable-ghost-hover-background:\s*var\(\s*--dn-color-surface-hover-translucent\s*\);/,
    );
    assert.match(
      modeTheme,
      /--dn-color-clickable-ghost-focus-background: transparent;/,
    );

    for (const state of ["active", "selected", "selected-active"]) {
      assert.match(
        modeTheme,
        new RegExp(
          `--dn-color-clickable-ghost-${state}-background:\\s*var\\(\\s*--dn-color-surface-selected-translucent\\s*\\);`,
        ),
      );
    }
  }
});

test("interaction primitives reject contradictory behavior attributes", async () => {
  const sourceDirectory = new URL("../../src/core/styles/", import.meta.url);
  const [clickable, typable] = await Promise.all(
    ["clickable.css", "typable.css"].map((file) =>
      readFile(new URL(file, sourceDirectory), "utf8"),
    ),
  );

  assert.match(clickable, /\[data-dn-clickable\]:not\(\[data-dn-typable\]\)/);
  assert.match(typable, /\[data-dn-typable\]:not\(\[data-dn-clickable\]\)/);
});
