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
import { densityDepths } from "../../../src/core/depths.mjs";
import { densityVariables } from "../../../src/core/variables.mjs";
import densityStylelintRule from "../../../src/core/tooling/stylelint-density-colors.mjs";

const modernStyles = async () =>
  (
    await Promise.all(
      ["light", "dark"].map((mode) =>
        readFile(
          new URL(
            `../../../src/theme/themes/density-modern-${mode}.css`,
            import.meta.url,
          ),
          "utf8",
        ),
      ),
    )
  ).join("\n");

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

test("finds declarations for registered variables owned by React stylesheets", async () => {
  const report = await inspectVariables();
  assert.deepEqual(report.imaginaryVariables, []);
});

test("named and semantic colors use their own hues and share the same treatments", async () => {
  const [theme, internal, clickable] = await Promise.all([
    modernStyles(),
    readFile(
      new URL("../../../src/core/styles/internal.css", import.meta.url),
      "utf8",
    ),
    readFile(
      new URL("../../../src/core/styles/clickable.css", import.meta.url),
      "utf8",
    ),
  ]);

  assert.match(theme, /--dn-color-red: #e60000;/);
  assert.match(theme, /--dn-color-red: #ff5050;/);
  for (const color of [
    "red",
    "yellow",
    "green",
    "blue",
    "purple",
    "destructive",
    "warning",
    "success",
  ]) {
    assert.ok(
      internal.includes(
        `:where([data-dn-color="${color}"]) {\n  --dn-color-current-hue: var(--dn-color-${color});`,
      ),
      `${color} reads its theme hue`,
    );
  }
  for (const hue of ["red", "yellow", "green", "blue", "purple"]) {
    for (const channel of ["background", "border", "foreground"]) {
      const token = `--dn-color-${hue}-${channel}`;
      assert.doesNotMatch(theme, new RegExp(`${token}:`));
      assert.match(internal, new RegExp(`${token}:`));
    }
  }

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
        const token = `--dn-color-current-clickable-${emphasis}-${state}-${channel}`;
        assert.match(internal, new RegExp(`${token}:`));
        assert.match(
          clickable,
          new RegExp(
            `--dn-clickable-${state}-${channel}:[^;]*var\\(\\s*${token}\\s*[,)]`,
          ),
        );
      }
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

test("Stylelint allows component properties only where explicitly configured", async () => {
  const code = `
    .chart {
      --dn-chart-color: red;
      color: var(--dn-chart-color);
      height: var(--dn-unknown-height);
    }
  `;
  const lintComponent = async (codeFilename) => {
    const result = await stylelint.lint({ code, codeFilename });
    return result.results[0].warnings.map((warning) => warning.text);
  };

  const chartWarnings = await lintComponent(
    "src/react/charts/shared/Chart.css",
  );
  assert.equal(chartWarnings.length, 2);
  assert.match(chartWarnings[0], /Unexpected literal color "red"/);
  assert.match(
    chartWarnings[1],
    /Unknown Density custom property "--dn-unknown-height"/,
  );

  const fadeWarnings = await lintComponent(
    "src/react/components/Fade/Fade.css",
  );
  assert.equal(fadeWarnings.length, 4);
  assert.equal(
    fadeWarnings.filter((warning) => warning.includes('"--dn-chart-color"'))
      .length,
    2,
  );
});

test("Stylelint accepts colors derived from tokens and rejects literal origins and fallbacks", async () => {
  const result = await stylelint.lint({
    code: `
      .example {
        color: var(--dn-color-blue);
        background: var(--dn-color-purple, red);
        border-color: red;
        outline-color: color(from var(--dn-color-green) srgb r g b);
        box-shadow: 0 0 1px rgb(from red r g b);
      }
    `,
    config: {
      plugins: [densityStylelintRule],
      rules: { "density/no-rogue-tokens": true },
    },
  });

  const warnings = result.results[0].warnings;
  assert.equal(warnings.length, 3);
  for (const warning of warnings) {
    assert.match(warning.text, /Unexpected literal color "red"/);
  }
});

test("size scopes provide inherited native typography and step-down context", async () => {
  const source = await readFile(
    new URL("../../../src/core/styles/internal.css", import.meta.url),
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
    new URL("../../../src/core/styles/internal.css", import.meta.url),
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
    new URL("../../../src/core/styles/internal.css", import.meta.url),
    "utf8",
  );

  assert.match(
    source,
    /:where\(:root, \[data-dn-theme\]\)\s*\{\s*--dn-color-depth-adjacent: var\(\s*--dn-color-depth-stripe-0,\s*var\(--dn-color-depth--1\)/,
  );

  for (const depth of densityDepths) {
    const adjacentDepth = depth === 0 ? -1 : depth - Math.sign(depth);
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
      new URL(
        "../../../src/react/components/Button/Button.css",
        import.meta.url,
      ),
      "utf8",
    ),
    readFile(
      new URL("../../../src/react/components/Input/Input.css", import.meta.url),
      "utf8",
    ),
    readFile(
      new URL(
        "../../../src/react/components/Textarea/Textarea.css",
        import.meta.url,
      ),
      "utf8",
    ),
    readFile(
      new URL("../../../src/react/components/Text/Text.css", import.meta.url),
      "utf8",
    ),
  ]);

  for (const source of [button, input, textarea, label]) {
    assert.match(source, /var\(--dn-size-current-font\)/);
    assert.match(source, /var\(--dn-size-current-line\)/);
  }

  assert.match(
    button,
    /height:\s*calc\([^;]*--dn-size-current-height[^;]*--dn-padding-scale/s,
  );
  assert.match(
    button,
    /padding:\s*0\s+calc\(var\(--dn-padding-5\) \* var\(--dn-padding-scale\)\)/,
  );
  assert.match(input, /height: var\(--dn-size-current-height\)/);
  assert.match(input, /padding:\s*var\(--dn-padding-3\) var\(--dn-padding-4\)/);
  assert.match(
    textarea,
    /padding:\s*var\(--dn-padding-3\) var\(--dn-padding-4\)/,
  );
});

test("surface utilities expose every public border, radius, and shadow value", async () => {
  const [contract, internal, effects, theme] = await Promise.all([
    readFile(new URL("../../../src/core/index.ts", import.meta.url), "utf8"),
    readFile(
      new URL("../../../src/core/styles/internal.css", import.meta.url),
      "utf8",
    ),
    readFile(
      new URL("../../../src/core/styles/effects.css", import.meta.url),
      "utf8",
    ),
    modernStyles(),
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
    assert.match(effects, new RegExp(`data-dn-shadow="${value}"`));
    if (value !== "none")
      assert.match(theme, new RegExp(`--dn-shadow-${value}:`));
  }
  assert.match(
    internal,
    /:where\(\[data-dn-border="border"\]\)\s*\{\s*outline:\s*1px\s+solid\s+var\(--dn-color-border\);/,
  );
  assert.match(internal, /--dn-radius-sm\);/);
});

test("surface border edges use logical properties and can be combined", async () => {
  const internal = await readFile(
    new URL("../../../src/core/styles/internal.css", import.meta.url),
    "utf8",
  );

  for (const edge of [
    "block-start",
    "block-end",
    "inline-start",
    "inline-end",
  ]) {
    assert.match(
      internal,
      new RegExp(
        `:where\\(\\[data-dn-border~="${edge}"\\]\\)\\s*\\{\\s*border-${edge}:\\s*1px\\s+solid`,
      ),
    );
  }
});

test("typables default to primary colors while preserving emphasis overrides", async () => {
  const sourceDirectory = new URL("../../../src/core/styles/", import.meta.url);
  const [clickable, typable, theme] = await Promise.all(
    [
      "clickable.css",
      "typable.css",
      "../../theme/themes/density-modern-dark.css",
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
  assert.match(theme, /--dn-color-surface: #2b3036;/);
  assert.match(theme, /--dn-color-border: #3a4047;/);
  for (const token of [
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
  const defaults = await readFile(
    new URL("../../../src/core/styles/semantic-colors.css", import.meta.url),
    "utf8",
  );
  for (const themeName of ["modern", "acid"]) {
    const dark = await readFile(
      new URL(
        `../../../src/theme/themes/density-${themeName}-dark.css`,
        import.meta.url,
      ),
      "utf8",
    );
    const light =
      themeName === "modern"
        ? await readFile(
            new URL(
              "../../../src/theme/themes/density-modern-light.css",
              import.meta.url,
            ),
            "utf8",
          )
        : undefined;
    const token = (styles, emphasis, state, channel) => {
      const name = `--dn-color-typable-${emphasis}-${state}-${channel}`;
      const pattern = new RegExp(`${name}:\\s*([^;]+);`);
      const match = styles.match(pattern) ?? defaults.match(pattern);
      assert.ok(match, `expected ${themeName} ${name}`);
      return match[1].replace(/\s+/g, "");
    };

    if (light) {
      assert.equal(token(light, "primary", "normal", "background"), "#ffffff");
      assert.equal(
        token(light, "primary", "normal", "border"),
        "var(--dn-color-border)",
      );
      for (const state of ["normal", "focus", "disabled"]) {
        assert.equal(token(light, "secondary", state, "background"), "#f3f4f6");
      }
      assert.equal(
        token(light, "secondary", "normal", "border"),
        "transparent",
      );
    }
    for (const emphasis of ["primary", "secondary"]) {
      for (const state of ["normal", "focus", "disabled"]) {
        assert.equal(
          token(dark, emphasis, state, "background"),
          themeName === "modern" ? "#343a41" : "#0d1d0d",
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
      if (light)
        assert.equal(
          token(light, emphasis, "focus", "border"),
          "var(--dn-color-focus)",
        );
    }
  }
});

test("base ghost clickables use transparent depth-independent interaction overlays", async () => {
  for (const [mode, hoverOverlay, selectedOverlay] of [
    ["light", "rgb(17 24 39 / 3%)", "rgb(17 24 39 / 6%)"],
    ["dark", "rgb(255 255 255 / 4%)", "rgb(255 255 255 / 8%)"],
  ]) {
    const modeTheme = await readFile(
      new URL(
        `../../../src/theme/themes/density-modern-${mode}.css`,
        import.meta.url,
      ),
      "utf8",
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
  const sourceDirectory = new URL("../../../src/core/styles/", import.meta.url);
  const [clickable, typable] = await Promise.all(
    ["clickable.css", "typable.css"].map((file) =>
      readFile(new URL(file, sourceDirectory), "utf8"),
    ),
  );

  assert.match(clickable, /\[data-dn-clickable\]:not\(\[data-dn-typable\]\)/);
  assert.match(typable, /\[data-dn-typable\]:not\(\[data-dn-clickable\]\)/);
});

test("padding uses a local scale independent of the size scope", async () => {
  const mechanics = await readFile(
    new URL("../../../src/core/styles/internal.css", import.meta.url),
    "utf8",
  );
  const layout = await readFile(
    new URL("../../../src/core/styles/layout.css", import.meta.url),
    "utf8",
  );
  assert.match(mechanics, /:where\(:root\)\s*\{[^}]*--dn-padding-scale:\s*1;/s);
  assert.match(
    mechanics,
    /:where\(\[data-dn-layout\]\)\s*\{[^}]*--dn-padding-scale:\s*0;/s,
  );
  for (const [name, scale] of [
    ["none", 0],
    ["sm", 0.75],
    ["md", 1],
    ["lg", 1.5],
  ]) {
    const scope = mechanics.match(
      new RegExp(
        `:where\\(\\[data-dn-padding="${name}"\\]\\)\\s*\\{([^}]+)\\}`,
      ),
    );
    assert.ok(scope, name);
    assert.match(scope[1], new RegExp(`--dn-padding-scale:\\s*${scale};`));
    assert.doesNotMatch(scope[1], /--dn-size-|font-size|line-height|gap:/);
  }
  assert.match(
    layout,
    /padding:\s*calc\(var\(--dn-padding-4\) \* var\(--dn-padding-scale\)\)/s,
  );
  assert.doesNotMatch(layout, /padding:\s*(?:0\.5|0\.75|1)rem/);
});

test("shared padding lengths recompute from each element's size and theme factor", async () => {
  const mechanics = await readFile(
    new URL("../../../src/core/styles/internal.css", import.meta.url),
    "utf8",
  );
  const localTokens = mechanics.match(/:where\(\*\)\s*\{([^}]+)\}/s)?.[1];
  assert.ok(localTokens, "padding lengths must resolve on every element");
  for (const step of [1, 2, 3, 4, 5, 6, 7, 8]) {
    const name = `--dn-padding-${step}`;
    const declaration = localTokens.match(
      new RegExp(`${name}:\\s*calc\\(([^;]+)\\);`),
    )?.[1];
    assert.ok(declaration, name);
    assert.equal(
      declaration.replace(/\s+/g, " ").trim(),
      `var(--dn-size-current-height) * ${step} / 16 * var(--dn-padding-factor)`,
    );
    assert.doesNotMatch(declaration, /--dn-padding-scale/);
    const token = densityVariables.find((token) => token.name === name);
    assert.equal(token?.visibility, "internal");
    assert.equal(token?.owner, "src/core/styles/internal.css");
  }
});
