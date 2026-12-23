import { readFileSync } from "node:fs";
import { convert } from "@asamuzakjp/css-color";
import postcss from "postcss";
import { expect, it } from "vitest";
import { contrastRatio } from "../../../src/theme/contrast.mjs";
import {
  densityThemeVariables,
  densityThemes,
} from "../../../src/theme/index.mjs";
import { validateTheme } from "../../../src/theme/validate.mjs";

const stylesheet = (id) =>
  readFileSync(
    new URL(`../../../src/theme/themes/${id}.css`, import.meta.url),
    "utf8",
  );
const tokens = (id) => {
  const values = new Map();
  postcss
    .parse(stylesheet(id))
    .walkDecls(({ prop, value }) =>
      values.set(prop, value.replace(/\s+/g, " ")),
    );
  return values;
};

it("defaults placeholder text to local tertiary text and dims Nord and Acid explicitly", () => {
  expect(
    densityThemeVariables.find(
      ({ name }) => name === "--dn-color-text-placeholder",
    ),
  ).toMatchObject({ fallbackTo: "--dn-color-text-tertiary" });
  expect(tokens("density-nord-dark").get("--dn-color-text-placeholder")).toBe(
    "#adbad1",
  );
  expect(tokens("density-acid-dark").get("--dn-color-text-placeholder")).toBe(
    "#21960c",
  );
});

it("keeps strong borders optional and local while removing the translucent border contract", () => {
  expect(
    densityThemeVariables.find(
      ({ name }) => name === "--dn-color-border-strong",
    ),
  ).toMatchObject({ fallbackTo: "--dn-color-border" });
  expect(
    densityThemeVariables.some(
      ({ name }) => name === "--dn-color-border-translucent",
    ),
  ).toBe(false);
  const css = stylesheet("density-modern-dark").replace(
    /--dn-color-border-strong:[^;]+;/,
    "",
  );
  expect(validateTheme(css).valid).toBe(true);
});

it.each(densityThemes)(
  "keeps $id outline fields separate from general dividers",
  ({ id }) => {
    const values = tokens(id);
    for (const state of ["normal", "disabled"])
      expect(values.get(`--dn-color-typable-outline-${state}-border`)).toBe(
        "var(--dn-color-border-strong)",
      );
    expect(stylesheet(id)).not.toContain("border-translucent");
  },
);

it("gives Onyx darker neutral surfaces and rounder corners than Modern", () => {
  const onyx = tokens("density-onyx-dark");
  const modern = tokens("density-modern-dark");
  for (const depth of [-2, -1, 0, 1, 2]) {
    const value = onyx.get(`--dn-color-depth-${depth}`);
    const channels = value
      .slice(1)
      .match(/../g)
      .map((channel) => Number.parseInt(channel, 16));
    expect(new Set(channels).size).toBe(1);
    expect(channels[0]).toBeLessThan(
      Number.parseInt(modern.get(`--dn-color-depth-${depth}`).slice(1, 3), 16),
    );
  }
  for (const size of ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"])
    expect(
      Number.parseInt(onyx.get(`--dn-radius-${size}`), 10),
    ).toBeGreaterThan(Number.parseInt(modern.get(`--dn-radius-${size}`), 10));
  expect(
    densityThemes.find(({ id }) => id === "density-onyx-dark"),
  ).toMatchObject({ name: "Onyx", colorMode: "dark" });
});

it("gives Onyx softer tertiary text while retaining readable depth and field contrast", () => {
  const onyx = tokens("density-onyx-dark");
  const modern = tokens("density-modern-dark");
  const tertiary = convert.colorToRgb(onyx.get("--dn-color-text-tertiary"));
  const modernTertiary = convert.colorToRgb(
    modern.get("--dn-color-text-tertiary"),
  );
  const base = convert.colorToRgb(onyx.get("--dn-color-depth-0"));
  expect(contrastRatio(tertiary, base)).toBeLessThan(
    contrastRatio(modernTertiary, base),
  );

  for (const surface of [
    "depth--2",
    "depth--1",
    "depth-0",
    "depth-1",
    "depth-2",
    "item",
    "typable-primary-normal-background",
  ]) {
    const background = convert.colorToRgb(onyx.get(`--dn-color-${surface}`));
    expect(contrastRatio(tertiary, background)).toBeGreaterThanOrEqual(4.5);
  }
});

it("halves Onyx neutral border luminance and the translucent card outline opacity", () => {
  const onyx = tokens("density-onyx-dark");
  const previousBorders = {
    border: "#414141",
    "border-strong": "#727272",
    "clickable-outline-normal-border": "#555555",
    "clickable-outline-disabled-border": "#323232",
    "clickable-outline-hover-border": "#727272",
    "clickable-outline-active-border": "#727272",
    "clickable-outline-focus-border": "#727272",
    "clickable-outline-selected-border": "#727272",
    "clickable-outline-selected-active-border": "#727272",
  };
  const luminance = (color) =>
    (contrastRatio(convert.colorToRgb(color), [0, 0, 0, 1]) - 1) * 0.05;

  for (const [token, previous] of Object.entries(previousBorders)) {
    expect(luminance(onyx.get(`--dn-color-${token}`))).toBeLessThanOrEqual(
      luminance(previous) / 2,
    );
  }
  expect(convert.colorToRgb(onyx.get("--dn-color-card-border"))).toEqual([
    255, 255, 255, 0.05,
  ]);
  expect(onyx.get("--dn-color-focus")).toBe("var(--dn-color-text-tertiary)");
});
