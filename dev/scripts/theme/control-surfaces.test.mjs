import { readFile } from "node:fs/promises";
import postcss from "postcss";
import { convert } from "@asamuzakjp/css-color";
import { expect, it } from "vitest";
import {
  densityThemes,
  densityThemeVariables,
} from "../../../src/theme/index.mjs";
import { contrastRatio } from "../../../src/theme/contrast.mjs";

const fallbacks = new Map(
  densityThemeVariables.map(({ name, fallbackTo }) => [name, fallbackTo]),
);
const buttonStates = [
  "normal",
  "hover",
  "active",
  "focus",
  "disabled",
  "selected",
  "selected-active",
];
const darkButtonBackgrounds = {
  "density-onyx-dark": [
    "#292929",
    "#383838",
    "#383838",
    "#383838",
    "#292929",
    "#383838",
    "#383838",
  ],
  "density-modern-dark": [
    "#343a41",
    "#484f58",
    "#484f58",
    "#484f58",
    "#343a41",
    "#484f58",
    "#484f58",
  ],
  "density-acid-dark": [
    "#0b100b",
    "#101610",
    "#101610",
    "#101610",
    "#0b100b",
    "#101610",
    "#101610",
  ],
  "density-one-dark-dark": [
    "#323842",
    "#383e49",
    "#3d4551",
    "#383e49",
    "#323842",
    "#3b4f63",
    "#41576e",
  ],
  "density-solarized-dark": [
    "#103b46",
    "#18414c",
    "#204752",
    "#18414c",
    "#103b46",
    "#20565c",
    "#295f65",
  ],
  "density-gruvbox-dark": [
    "#38322f",
    "#403932",
    "#473f35",
    "#403932",
    "#38322f",
    "#504c2d",
    "#5a562f",
  ],
  "density-dracula-dark": [
    "#343647",
    "#3a3c4e",
    "#404355",
    "#3a3c4e",
    "#343647",
    "#4e4869",
    "#574f74",
  ],
  "density-catppuccin-dark": [
    "#292a3d",
    "#303043",
    "#36364b",
    "#303043",
    "#292a3d",
    "#484260",
    "#524a6b",
  ],
  "density-nord-dark": [
    "#3b4252",
    "#404858",
    "#434c5e",
    "#404858",
    "#3b4252",
    "#4a5a6a",
    "#506272",
  ],
  "density-studio-dark": [
    "#495145",
    "#555f50",
    "#3b4437",
    "#555f50",
    "#343a41",
    "#3b4437",
    "#3b4437",
  ],
  "density-sculpted-dark": [
    "#30302e",
    "#3a3a37",
    "#20201e",
    "#3a3a37",
    "#343a41",
    "#20201e",
    "#20201e",
  ],
};
const fieldStates = ["normal", "focus", "disabled"];

it.each(densityThemes)(
  "$id keeps field, button, and canvas colors independent and readable",
  async ({ id, colorMode }) => {
    const css = await readFile(
      new URL(`../../../src/theme/themes/${id}.css`, import.meta.url),
      "utf8",
    );
    const tokens = new Map();
    postcss.parse(css).walkDecls(({ prop, value }) => tokens.set(prop, value));
    const resolve = (name, family) => {
      if (family) {
        expect(name).not.toMatch(/depth-|surface-hover/);
        expect(name).not.toContain(
          family === "typable" ? "clickable" : "typable",
        );
      }
      const value = tokens.get(name) ?? `var(${fallbacks.get(name)})`;
      return value.replace(/var\(\s*(--[\w-]+)\s*\)/g, (_, alias) =>
        resolve(alias, family),
      );
    };
    const color = (name, family) => convert.colorToRgb(resolve(name, family));
    const white = [255, 255, 255, 1];
    const brightness = (name, family) =>
      contrastRatio(color(name, family), white);
    const canvas = brightness("--dn-color-depth-0");
    if (colorMode === "light") {
      expect(
        brightness(
          "--dn-color-clickable-secondary-normal-background",
          "clickable",
        ),
      ).toBeGreaterThan(canvas);
    }

    for (const state of fieldStates) {
      for (const tier of ["primary", "secondary"]) {
        const prefix = `--dn-color-typable-${tier}-${state}`;
        const fill = color(`${prefix}-background`, "typable");
        if (state !== "disabled") {
          expect(
            contrastRatio(color(`${prefix}-foreground`), fill),
          ).toBeGreaterThanOrEqual(4.5);
        }
      }
      const primary = `--dn-color-typable-primary-${state}-background`;
      const secondary = `--dn-color-typable-secondary-${state}-background`;
      if (colorMode === "dark") {
        expect(color(primary)).toEqual(color(secondary));
        expect(brightness(primary)).toBeLessThan(canvas);
      } else if (state !== "disabled") {
        expect(brightness(primary)).toBeLessThan(brightness(secondary));
      }
    }
    if (colorMode === "dark") {
      expect(
        buttonStates.map((state) =>
          resolve(`--dn-color-clickable-secondary-${state}-background`),
        ),
      ).toEqual(darkButtonBackgrounds[id]);
    }
    for (const state of buttonStates) {
      const prefix = `--dn-color-clickable-secondary-${state}`;
      const fill = color(`${prefix}-background`, "clickable");
      if (state !== "disabled") {
        expect(
          contrastRatio(color(`${prefix}-foreground`), fill),
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
  },
);
