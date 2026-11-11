import { readFileSync } from "node:fs";
import postcss from "postcss";
import { describe, expect, it } from "vitest";
import { contrastRatio } from "../../src/theme/contrast.mjs";
import { densityThemes } from "../../src/theme/index.mjs";

const themeTokens = (theme, mode) => {
  const tokens = new Map();
  const css = readFileSync(
    new URL(`../../src/theme/themes/density-${theme}.css`, import.meta.url),
    "utf8",
  );
  postcss.parse(css).walkRules((rule) => {
    const dark = rule.selector.includes('data-dn-color-mode="dark"');
    if (dark && mode !== "dark") return;
    rule.walkDecls(({ prop, value }) => tokens.set(prop, value));
  });
  return tokens;
};

const palette = (theme, mode, defaults = {}) => {
  const tokens = themeTokens(theme, mode);
  const color = (name) => {
    const value = tokens.get(`--dn-color-${name}`) ?? defaults[name];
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

it("keeps named palettes legible across built-in themes", () => {
  const css = readFileSync(
    new URL("../../src/core/styles/internal.css", import.meta.url),
    "utf8",
  );
  const defaults = Array.from(
    css.matchAll(
      /--dn-color-(blue|purple): light-dark\((#[\da-f]+), (#[\da-f]+)\)/g,
    ),
    ([, name, light, dark]) => [name, { light, dark }],
  );
  expect(defaults.map(([name]) => name)).toEqual(["blue", "purple"]);

  for (const { id, colorModes } of densityThemes) {
    for (const mode of colorModes) {
      const color = palette(
        id.replace(/^density-/, ""),
        mode,
        Object.fromEntries(
          defaults.map(([name, values]) => [name, values[mode]]),
        ),
      );
      expect(
        contrastRatio(color("red"), color("surface")),
        `${id} ${mode} red on the base surface`,
      ).toBeGreaterThanOrEqual(4.5);

      const blue = color("blue");
      expect(
        blue[2] - blue[0],
        `${id} ${mode} blue saturation`,
      ).toBeGreaterThanOrEqual(100);
      expect(blue[2], `${id} ${mode} blue hue`).toBeGreaterThan(blue[1]);

      for (const [hue] of defaults) {
        const foreground = color(hue);
        const activeTint = [...foreground.slice(0, 3), 0.14];
        expect(
          contrastRatio(foreground, color("surface")),
          `${id} ${mode} ${hue} on the base surface`,
        ).toBeGreaterThanOrEqual(4.5);
        expect(
          contrastRatio(
            foreground,
            [...foreground.slice(0, 3), 0.2],
            color("surface"),
          ),
          `${id} ${mode} ${hue} on the active filled tint`,
        ).toBeGreaterThanOrEqual(4.5);
        for (const depth of [-2, -1, 0, 1, 2]) {
          expect(
            contrastRatio(foreground, activeTint, color(`depth-${depth}`)),
            `${id} ${mode} ${hue} on the active tint at depth ${depth}`,
          ).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  }
});

it("gives Modern dark blue and purple readable backgrounds beside other palette surfaces", () => {
  const color = palette("modern", "dark", {
    blue: "#82ceff",
    purple: "#e5caff",
  });
  for (const hue of ["blue", "purple"]) {
    const background = color(`${hue}-background`);
    expect(contrastRatio(color(hue), background)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(background, color("surface"))).toBeLessThan(1.25);
  }
  const light = themeTokens("modern", "light");
  const acid = themeTokens("acid", "dark");
  for (const hue of ["blue", "purple"]) {
    expect(light.has(`--dn-color-${hue}-background`)).toBe(false);
    expect(acid.has(`--dn-color-${hue}-background`)).toBe(false);
  }
});

it("keeps Modern dark reds distinct on the highest raised surface", () => {
  const color = palette("modern", "dark");
  expect(
    contrastRatio(color("chart-negative"), color("depth-2")),
  ).toBeGreaterThan(3.7);
  expect(
    contrastRatio(color("red-foreground"), color("depth-2")),
  ).toBeGreaterThan(3.8);
});

it("uses Modern's proportional UI font while retaining Acid's explicit monospace font", () => {
  const acid = themeTokens("acid", "light");
  const modern = themeTokens("modern", "light");
  expect(acid.get("--dn-font-family")).toBe(modern.get("--dn-font-family"));
  expect(acid.get("--dn-font-family-mono")).toBe(
    modern.get("--dn-font-family-mono"),
  );
  expect(acid.get("--dn-font-family")).not.toBe(
    acid.get("--dn-font-family-mono"),
  );
});

describe.each(["light", "dark"])("saturated palettes in %s mode", (mode) => {
  it("gives Acid a near-black green base above its black recessed depths", () => {
    const color = palette("acid", mode);
    const black = color("depth--2");
    const base = color("depth-0");
    expect(black).toEqual([0, 0, 0, 1]);
    expect(color("depth--1")).toEqual(black);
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

  it("keeps Modern red accents saturated and destructive actions readable", () => {
    const color = palette("modern", mode);
    for (const token of [
      "red",
      "red-foreground",
      "chart-negative",
      "debug",
      "map-compass-north",
    ]) {
      const [red, green, blue] = color(token);
      expect(red).toBeGreaterThanOrEqual(3 * Math.max(green, blue));
    }
    for (const emphasis of ["primary", "secondary"]) {
      expect(
        contrastRatio(
          color(`clickable-red-${emphasis}-normal-foreground`),
          color(`clickable-red-${emphasis}-normal-background`),
        ),
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("uses distinct fluorescent Acid chart colors and readable status actions", () => {
    const color = palette("acid", mode);
    const series = Array.from({ length: 6 }, (_, index) =>
      color(`chart-series-${index + 1}`),
    );
    expect(new Set(series.map(String)).size).toBe(6);
    for (const channels of [
      ...series,
      color("chart-positive"),
      color("chart-negative"),
    ]) {
      const rgb = channels.slice(0, 3);
      expect(Math.max(...rgb)).toBe(255);
      expect(Math.max(...rgb) - Math.min(...rgb)).toBeGreaterThanOrEqual(235);
    }
    for (const hue of ["green", "red"]) {
      expect(
        color(`chart-${hue === "green" ? "positive" : "negative"}`),
      ).toEqual(color(hue));
      for (const emphasis of ["primary", "secondary"]) {
        expect(
          contrastRatio(
            color(`clickable-${hue}-${emphasis}-normal-foreground`),
            color(`clickable-${hue}-${emphasis}-normal-background`),
          ),
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
});
