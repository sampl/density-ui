import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { convert } from "@asamuzakjp/css-color";
import postcss from "postcss";
import { test } from "vitest";
import { densityDepths } from "../../../src/core/depths.mjs";
import {
  densityDerivedPaletteVariableNames,
  densityGeneratedThemeVariables,
  densityThemeContrastPairs,
  densityThemeVariableNames,
  densityThemeVariables,
  densityThemes,
} from "../../../src/theme/index.mjs";
import { validateTheme } from "../../../src/theme/validate.mjs";
import { readDepthColorReference } from "../../../src/theme/depths.mjs";
import { renderThemeDeclarations } from "./generate-types.mjs";

const stripePrefix = "--dn-color-depth-stripe-";
const stripeFallbacks = new Map(
  densityThemeVariables
    .filter(({ name }) => name.startsWith(stripePrefix))
    .map(({ name, fallbackTo }) => [
      Number(name.slice(stripePrefix.length)),
      fallbackTo,
    ]),
);
const depthColorFallbacks = new Map(
  densityThemeVariables
    .filter(({ name }) => /^--dn-color-depth--?[123]$/.test(name))
    .map(({ name, fallbackTo }) => [name, fallbackTo]),
);

test("theme catalog owns only unique public appearance values with editor metadata", () => {
  assert.equal(
    new Set(densityThemeVariableNames).size,
    densityThemeVariables.length,
  );
  assert.equal(
    densityThemeVariables.filter(
      ({ fallbackTo, initialValue }) =>
        !fallbackTo && initialValue === undefined,
    ).length,
    141,
  );
  assert.ok(Object.isFrozen(densityThemeVariables));
  for (const variable of densityThemeVariables) {
    assert.equal(variable.visibility, "public");
    assert.ok(variable.description && variable.category);
    assert.ok(variable.categoryPath.length > 0);
    assert.ok(Object.isFrozen(variable.categoryPath));
    assert.ok(Object.isFrozen(variable));
    assert.ok(
      [
        "color",
        "length",
        "number",
        "font-family",
        "shadow",
        "background-image",
        "shadow-list",
      ].includes(variable.valueType),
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

test("general colors have explicit subgroups", () => {
  const examples = {
    "accent-hover": "accent",
    "border-strong": "border",
    "card-shadow": "card",
    "depth-0": "depth",
    "depth-stripe-0": "depth",
    debug: "debug",
    "focus-shadow": "focus",
    item: "item",
    "map-location": "map",
    "mac-traffic-close-border": "os-specific",
    "modal-backdrop": "surface",
    "skeleton-translucent": "surface",
    "text-secondary": "text",
  };
  for (const [suffix, group] of Object.entries(examples)) {
    const variable = densityThemeVariables.find(
      ({ name }) => name === `--dn-color-${suffix}`,
    );
    assert.deepEqual(variable?.categoryPath, ["general", group]);
    assert.equal(variable.category, "Color");
  }
  assert.ok(
    densityThemeVariables
      .filter(({ categoryPath }) => categoryPath[0] === "general")
      .every(({ categoryPath }) => categoryPath.length === 2),
  );
});

test("interaction colors group channels by emphasis and state", () => {
  for (const [path, category] of [
    [["clickable", "primary", "selected-active"], "Clickable colors"],
    [["typable", "secondary", "disabled"], "Typable colors"],
  ]) {
    const variables = densityThemeVariables.filter(
      ({ categoryPath }) => categoryPath.join("/") === path.join("/"),
    );
    assert.deepEqual(
      variables.map(({ name }) => name),
      ["background", "border", "foreground"].map(
        (channel) => `--dn-color-${path.join("-")}-${channel}`,
      ),
    );
    assert.ok(variables.every((variable) => variable.category === category));
  }
});

test("derived palette colors are separate from theme appearance inputs", () => {
  assert.ok(Object.isFrozen(densityDerivedPaletteVariableNames));
  assert.equal(new Set(densityDerivedPaletteVariableNames).size, 20);
  for (const name of densityDerivedPaletteVariableNames)
    assert.ok(!densityThemeVariableNames.includes(name));
  assert.deepEqual(
    densityGeneratedThemeVariables.map(({ name }) => name),
    densityDerivedPaletteVariableNames,
  );
  const chartSeries = densityGeneratedThemeVariables.filter(
    ({ categoryPath }) => categoryPath.join("/") === "color/chart",
  );
  assert.deepEqual(
    chartSeries.map(({ generatedFrom }) => generatedFrom),
    ["blue", "purple", "green", "yellow", "red"].map(
      (hue) => `--dn-color-${hue}`,
    ),
  );
  for (const variable of densityGeneratedThemeVariables) {
    assert.ok(Object.isFrozen(variable));
    assert.ok(Object.isFrozen(variable.categoryPath));
    assert.ok(densityThemeVariableNames.includes(variable.generatedFrom));
  }
});

test("optional theme colors fall back to required colors without cycles", () => {
  const optional = densityThemeVariables.filter(
    ({ fallbackTo, valueType }) => fallbackTo && valueType === "color",
  );
  const fallbacks = new Map(
    optional.map(({ name, fallbackTo }) => [name, fallbackTo]),
  );
  const requiredColors = new Set(
    densityThemeVariables
      .filter(
        ({ fallbackTo, valueType }) => !fallbackTo && valueType === "color",
      )
      .map(({ name }) => name),
  );
  assert.equal(optional.length, 75);
  assert.deepEqual(
    [...depthColorFallbacks],
    densityDepths
      .filter((depth) => depth !== 0)
      .map((depth) => [
        `--dn-color-depth-${depth}`,
        `--dn-color-depth-${depth - Math.sign(depth)}`,
      ]),
  );
  for (const { name, fallbackTo } of optional) {
    const seen = new Set([name]);
    let source = fallbackTo;
    while (fallbacks.has(source)) {
      assert.ok(!seen.has(source), `Cycle in fallback for ${name}`);
      seen.add(source);
      source = fallbacks.get(source);
    }
    assert.ok(requiredColors.has(source));
  }
  assert.deepEqual(
    optional
      .filter(({ categoryPath }) => categoryPath.join("/") === "color/semantic")
      .map(({ name, fallbackTo }) => [name, fallbackTo]),
    [
      ["--dn-color-destructive", "--dn-color-red"],
      ["--dn-color-warning", "--dn-color-yellow"],
      ["--dn-color-success", "--dn-color-green"],
    ],
  );
  assert.deepEqual(
    optional
      .filter(({ categoryPath }) => categoryPath.join("/") === "color/chart")
      .map(({ name, fallbackTo }) => [name, fallbackTo]),
    [
      ["--dn-color-chart-axis", "--dn-color-border-strong"],
      ["--dn-color-chart-grid", "--dn-color-border"],
      ["--dn-color-chart-label", "--dn-color-text-secondary"],
      ["--dn-color-chart-negative", "--dn-color-destructive"],
      ["--dn-color-chart-positive", "--dn-color-success"],
    ],
  );
  assert.deepEqual(
    optional
      .filter(({ categoryPath }) => categoryPath.join("/") === "general/map")
      .map(({ name, fallbackTo }) => [name, fallbackTo]),
    [
      ["--dn-color-map-compass-north", "--dn-color-red"],
      ["--dn-color-map-location", "--dn-color-blue"],
    ],
  );
});

test("enabled clickable foregrounds default to the appropriate theme text color", () => {
  const clickables = densityThemeVariables.filter(
    ({ name, categoryPath }) =>
      categoryPath[0] === "clickable" && name.endsWith("-foreground"),
  );
  for (const { name, categoryPath, fallbackTo } of clickables) {
    const [, emphasis, state] = categoryPath;
    const isEnabledForeground =
      state !== "disabled" && name.endsWith("-foreground");
    assert.equal(
      fallbackTo,
      isEnabledForeground
        ? emphasis === "primary"
          ? "--dn-color-text-inverted"
          : "--dn-color-text"
        : undefined,
    );
  }
});

test("depth stripe catalog fallbacks match the scoped CSS", async () => {
  const css = postcss.parse(
    await readFile(
      new URL("../../../src/core/styles/internal.css", import.meta.url),
      "utf8",
    ),
  );
  const rules = new Map();
  css.walkDecls("--dn-color-depth-adjacent", ({ parent, value }) => {
    rules.set(parent.selector, value.replace(/\s/g, ""));
  });
  assert.deepEqual([...stripeFallbacks.keys()], [...densityDepths]);
  for (const [depth, fallbackTo] of stripeFallbacks)
    assert.equal(
      rules.get(`:where([data-dn-depth="${depth}"])`),
      `var(${stripePrefix}${depth},var(${fallbackTo}))`,
    );
  assert.equal(
    rules.get(":where(:root, [data-dn-theme])"),
    `var(${stripePrefix}0,var(${stripeFallbacks.get(0)}))`,
  );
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
  assert.equal(densityThemeContrastPairs.length, 35);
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
    densityDepths.map((depth) => `--dn-color-depth-${depth}`),
  );
  assert.ok(
    !densityThemeContrastPairs.some(({ foreground }) =>
      foreground.includes("disabled"),
    ),
  );
  assert.ok(
    densityThemeContrastPairs.some(
      ({ foreground, background, minimum }) =>
        foreground === "--dn-color-text" &&
        background === "--dn-color-item" &&
        minimum === 4.5,
    ),
  );
});

test.each(densityThemes.map(({ id, colorMode }) => [id, colorMode]))(
  "%s provides readable depth and stripes in %s mode",
  async (id, mode) => {
    const from = new URL(
      `../../../src/theme/themes/${id}.css`,
      import.meta.url,
    );
    const css = await readFile(from, "utf8");
    const report = validateTheme(css, { theme: id, from: from.pathname });
    assert.deepEqual(
      report.findings.filter(({ severity }) => severity === "error"),
      [],
    );

    const tokens = new Map();
    postcss.parse(css).walkRules((rule) => {
      rule.walkDecls(({ prop, value }) => tokens.set(prop, value));
    });
    const resolveColor = (name) => {
      const fallback = depthColorFallbacks.get(name);
      const value = tokens.get(name) ?? (fallback && `var(${fallback})`);
      assert.ok(value, `Missing depth color ${name}`);
      const alias = readDepthColorReference(value);
      return alias ? resolveColor(alias) : convert.colorToRgb(value);
    };
    assert.notDeepEqual(
      resolveColor("--dn-color-item"),
      resolveColor("--dn-color-depth-0"),
      "Contained items must remain distinct from the base app background",
    );
    const depthColors = new Set(
      [...stripeFallbacks.keys()].map((depth) =>
        resolveColor(`--dn-color-depth-${depth}`).join(),
      ),
    );
    for (const [depth, fallbackTo] of stripeFallbacks) {
      const surface = `--dn-color-depth-${depth}`;
      const override = tokens.get(`${stripePrefix}${depth}`) ?? "initial";
      const stripe = override === "initial" ? `var(${fallbackTo})` : override;
      const alias = readDepthColorReference(stripe);
      assert.ok(alias, `Depth ${depth} stripe must reference a depth color`);
      // An omitted outer surface and its default stripe can share a neighbor.
      const sharesOuterFallback =
        Math.abs(depth) === 3 &&
        !tokens.has(surface) &&
        override === "initial" &&
        alias === depthColorFallbacks.get(surface);
      if (depthColors.size > 1 && !sharesOuterFallback)
        assert.notDeepEqual(
          resolveColor(alias),
          resolveColor(surface),
          `Depth ${depth} stripe must differ from its surface`,
        );
    }
  },
);

test("built-in theme metadata and generated declarations stay consistent", async () => {
  assert.equal(densityThemes.length, 20);
  const actual = await readFile(
    new URL("../../../src/theme/index.d.ts", import.meta.url),
    "utf8",
  );
  assert.equal(actual, renderThemeDeclarations());
});
