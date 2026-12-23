import { readFileSync } from "node:fs";
import { convert } from "@asamuzakjp/css-color";
import postcss from "postcss";
import { describe, expect, it } from "vitest";
import { contrastRatio } from "../../../src/theme/contrast.mjs";
import {
  densityThemes,
  densityThemeVariables,
} from "../../../src/theme/index.mjs";

const fallbacks = new Map(
  densityThemeVariables.map(({ name, fallbackTo }) => [name, fallbackTo]),
);

const themeTokens = (theme, mode) => {
  const tokens = new Map();
  const css = readFileSync(
    new URL(
      `../../../src/theme/themes/density-${theme}${theme === "redmond-95" ? "" : `-${mode}`}.css`,
      import.meta.url,
    ),
    "utf8",
  );
  postcss.parse(css).walkRules((rule) => {
    rule.walkDecls(({ prop, value }) => tokens.set(prop, value));
  });
  return tokens;
};

const palette = (theme, mode) => {
  const tokens = themeTokens(theme, mode);
  const color = (name) => {
    const token = `--dn-color-${name}`;
    const fallbackTo = fallbacks.get(token);
    const value = tokens.get(token) ?? (fallbackTo && `var(${fallbackTo})`);
    const reference = /^var\(\s*--dn-color-([\w-]+)\s*\)$/.exec(value);
    if (reference) return color(reference[1]);
    expect(value).toMatch(/^#[\da-f]{6}$/i);
    return value
      .slice(1)
      .match(/../g)
      .map((channel) => Number.parseInt(channel, 16))
      .concat(1);
  };
  return color;
};

it("authors the five hue inputs without independent palette states or chart slots", () => {
  const hues = ["red", "yellow", "green", "blue", "purple"];
  for (const { id, colorMode } of densityThemes) {
    const name =
      id === "density-redmond-95"
        ? "redmond-95"
        : id.replace(/^density-/, "").replace(/-(light|dark)$/, "");
    const tokens = themeTokens(name, colorMode);
    for (const hue of hues)
      expect(tokens.get(`--dn-color-${hue}`), `${id} ${hue}`).toMatch(
        /^#[\da-f]{6}$/i,
      );
    for (const token of tokens.keys())
      expect(token).not.toMatch(
        /^--dn-color-(?:(?:red|yellow|green|blue|purple)-(?:foreground|background|border)$|clickable-(?:red|yellow|green|blue|purple)-|chart-series-)/,
      );
  }
});

it("keeps existing hue choices where a theme supplied an override", () => {
  expect(themeTokens("modern", "dark").get("--dn-color-blue")).toBe("#82ceff");
  expect(themeTokens("modern", "light").get("--dn-color-purple")).toBe(
    "#4c2375",
  );
  expect(themeTokens("nord", "dark").get("--dn-color-blue")).toBe("#92deff");
  expect(themeTokens("acid", "dark").get("--dn-color-purple")).toBe("#e0a1ff");
  expect(themeTokens("redmond-95", "light").get("--dn-color-blue")).toBe(
    "#00228a",
  );
});

it.each([
  ["light", 0.75],
  ["dark", 18 / 28],
])(
  "derives the Modern %s subtle shadow from its base color",
  (mode, opacity) => {
    const tokens = themeTokens("modern", mode);
    const shadow = "--dn-color-card-shadow";
    const subtle = tokens.get(`${shadow}-subtle`);
    const channels = convert.colorToRgb(subtle, {
      customProperty: { [shadow]: "rgb(12 34 56 / 50%)" },
    });
    expect(channels.slice(0, 3).map(Math.round)).toEqual([12, 34, 56]);
    expect(channels[3]).toBeCloseTo(opacity * 0.5, 3);
  },
);

it("keeps Modern dark negative chart marks distinct on the highest raised surface", () => {
  const color = palette("modern", "dark");
  expect(
    contrastRatio(color("chart-negative"), color("depth-2")),
  ).toBeGreaterThan(3.7);
});

it("uses white Modern light base and raised depths above cool recessed grays", () => {
  const tokens = themeTokens("modern", "light");
  expect(
    [-2, -1, 0, 1, 2].map((depth) => tokens.get(`--dn-color-depth-${depth}`)),
  ).toEqual(["#f9fafb", "#fcfcfd", "#ffffff", "#ffffff", "#ffffff"]);
});

it("keeps Modern light raised-depth stripes visible without carrying them into dark mode", () => {
  const light = themeTokens("modern", "light");
  const dark = themeTokens("modern", "dark");
  for (const depth of [1, 2]) {
    expect(light.get(`--dn-color-depth-stripe-${depth}`)).toBe(
      "var(--dn-color-depth--1)",
    );
    expect(dark.get(`--dn-color-depth-stripe-${depth}`)).toBe("initial");
  }
});

it("preserves Modern dark depths from darker recessed to lighter raised surfaces", () => {
  const tokens = themeTokens("modern", "dark");
  const depths = [-2, -1, 0, 1, 2];
  expect(
    depths.map((depth) => tokens.get(`--dn-color-depth-${depth}`)),
  ).toEqual(["#1d2024", "#24282d", "#2b3036", "#30353b", "#32373e"]);
  const color = palette("modern", "dark");
  const brightness = depths.map((depth) =>
    contrastRatio(color(`depth-${depth}`), [0, 0, 0, 1]),
  );
  for (let index = 1; index < brightness.length; index += 1) {
    expect(brightness[index]).toBeGreaterThan(brightness[index - 1]);
  }
});

it.each(["light", "dark"])(
  "uses semantic chart defaults in Density Modern %s",
  (mode) => {
    const tokens = themeTokens("modern", mode);
    const color = palette("modern", mode);
    expect(tokens.has("--dn-color-chart-negative")).toBe(false);
    expect(tokens.has("--dn-color-chart-positive")).toBe(false);
    expect(color("chart-negative")).toEqual(color("destructive"));
    expect(color("chart-positive")).toEqual(color("success"));
  },
);

it.each(["light", "dark"])(
  "uses palette map defaults in Density Modern %s",
  (mode) => {
    const tokens = themeTokens("modern", mode);
    const color = palette("modern", mode);
    expect(tokens.has("--dn-color-map-compass-north")).toBe(false);
    expect(tokens.has("--dn-color-map-location")).toBe(false);
    expect(color("map-compass-north")).toEqual(color("red"));
    expect(color("map-location")).toEqual(color("blue"));
  },
);

it("uses Modern's proportional UI font while retaining Acid's explicit monospace font", () => {
  const acid = themeTokens("acid", "dark");
  const modern = themeTokens("modern", "light");
  expect(acid.get("--dn-font-family")).toBe(modern.get("--dn-font-family"));
  expect(acid.get("--dn-font-family-mono")).toBe(
    modern.get("--dn-font-family-mono"),
  );
  expect(acid.get("--dn-font-family")).not.toBe(
    acid.get("--dn-font-family-mono"),
  );
});

describe("saturated Acid dark palette", () => {
  const mode = "dark";
  it("gives Acid five green depths above black in increasing brightness", () => {
    const color = palette("acid", mode);
    const black = [0, 0, 0, 1];
    const base = color("depth-0");
    for (const depth of [-2, -1, 0, 1, 2]) {
      const [red, green, blue] = color(`depth-${depth}`);
      expect(red).toBeGreaterThan(0);
      expect(green).toBeGreaterThan(red);
      expect(green).toBeGreaterThan(blue);
    }
    expect(contrastRatio(color("depth--1"), black)).toBeGreaterThan(1);
    expect(contrastRatio(color("depth--1"), black)).toBeLessThan(
      contrastRatio(base, black),
    );
    expect(base[1]).toBeGreaterThan(base[0]);
    expect(base[1]).toBeGreaterThan(base[2]);
    expect(contrastRatio(base, black)).toBeGreaterThan(1);
    expect(contrastRatio(base, black)).toBeLessThan(
      contrastRatio(color("depth-1"), black),
    );
  });

  it("keeps Acid supporting text saturated, ordered, and readable on neutral surfaces", () => {
    const tokens = themeTokens("acid", mode);
    const color = palette("acid", mode);
    const saturation = (channels) => {
      const maximum = Math.max(...channels.slice(0, 3));
      return (maximum - Math.min(...channels.slice(0, 3))) / maximum;
    };
    const primary = color("text");
    const secondary = color("text-secondary");
    const tertiary = color("text-tertiary");
    expect(saturation(secondary)).toBeCloseTo(saturation(primary), 2);
    expect(saturation(tertiary)).toBeCloseTo(saturation(primary), 2);
    expect(contrastRatio(primary, color("surface"))).toBeGreaterThan(
      contrastRatio(secondary, color("surface")),
    );
    expect(contrastRatio(secondary, color("surface"))).toBeGreaterThan(
      contrastRatio(tertiary, color("surface")),
    );
    const surfaces = [
      "surface",
      "surface-hover",
      "surface-active",
      ...[-2, -1, 0, 1, 2].map((depth) => `depth-${depth}`),
    ];
    for (const emphasis of ["primary", "secondary", "outline", "ghost"]) {
      for (const state of ["normal", "focus"])
        surfaces.push(`typable-${emphasis}-${state}-background`);
    }
    for (const emphasis of ["secondary", "outline"]) {
      for (const state of ["normal", "focus", "hover", "active"])
        surfaces.push(`clickable-${emphasis}-${state}-background`);
    }
    for (const surface of surfaces) {
      if (tokens.get(`--dn-color-${surface}`) === "transparent") continue;
      expect(contrastRatio(secondary, color(surface))).toBeGreaterThanOrEqual(
        7,
      );
      expect(contrastRatio(tertiary, color(surface))).toBeGreaterThanOrEqual(
        4.5,
      );
    }
    for (const emphasis of ["primary", "secondary", "outline", "ghost"]) {
      expect(color(`clickable-${emphasis}-disabled-foreground`)).toEqual(
        mode === "light" ? secondary : tertiary,
      );
    }
  });

  it("uses green control surfaces and a visible green focus indicator in Acid", () => {
    const tokens = themeTokens("acid", mode);
    const color = palette("acid", mode);
    const backgrounds = ["clickable-primary-disabled-background"];
    for (const emphasis of ["secondary", "outline"]) {
      for (const state of [
        "normal",
        "hover",
        "focus",
        "active",
        "selected",
        "selected-active",
        "disabled",
      ]) {
        backgrounds.push(`clickable-${emphasis}-${state}-background`);
      }
    }
    for (const token of backgrounds) {
      if (tokens.get(`--dn-color-${token}`) === "transparent") continue;
      const [red, green, blue] = color(token);
      expect(green).toBeGreaterThan(red);
      expect(green).toBeGreaterThan(blue);
    }
    const [red, green, blue] = color("focus");
    expect(green).toBeGreaterThan(red);
    expect(green).toBeGreaterThan(blue);
    expect(
      contrastRatio(color("focus"), color("surface")),
    ).toBeGreaterThanOrEqual(3);
    expect(
      contrastRatio(
        color("clickable-secondary-normal-foreground"),
        color("clickable-secondary-normal-background"),
      ),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("preserves Acid's fluorescent positive and negative chart roles", () => {
    const color = palette("acid", mode);
    for (const [role, hue] of [
      ["positive", "green"],
      ["negative", "red"],
    ]) {
      const channels = color(`chart-${role}`);
      expect(channels).toEqual(color(hue));
      const rgb = channels.slice(0, 3);
      expect(Math.max(...rgb)).toBe(255);
      expect(Math.max(...rgb) - Math.min(...rgb)).toBeGreaterThanOrEqual(235);
    }
  });
});

it.each(["light", "dark"])(
  "keeps Modern red accents saturated in %s",
  (mode) => {
    const color = palette("modern", mode);
    for (const token of [
      "red",
      "chart-negative",
      "debug",
      "map-compass-north",
    ]) {
      const [red, green, blue] = color(token);
      expect(red).toBeGreaterThanOrEqual(3 * Math.max(green, blue));
    }
  },
);
