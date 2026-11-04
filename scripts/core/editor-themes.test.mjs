import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// cspell:ignore fafafa eceff
const themes = {
  "one-dark": ["fafafa", "282c34"],
  solarized: ["fdf6e3", "002b36"],
  gruvbox: ["fbf1c7", "282828"],
  dracula: ["faf8fd", "282a36"],
  catppuccin: ["eff1f5", "1e1e2e"],
  nord: ["eceff4", "2e3440"],
};
const depths = [1, 2, 3, 4, 5, 6, 7];
const enabledStates = [
  "normal",
  "hover",
  "active",
  "focus",
  "selected",
  "selected-active",
];

function luminance(hex) {
  const [red, green, blue] = [0, 2, 4].map((offset) => {
    const channel = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(first, second) {
  const [lighter, darker] = [luminance(first), luminance(second)].sort(
    (a, b) => b - a,
  );
  return (lighter + 0.05) / (darker + 0.05);
}

for (const [name, [lightCanvas, darkCanvas]] of Object.entries(themes)) {
  describe(name, () => {
    const id = `density-${name}`;
    const css = readFileSync(
      new URL(`../../src/core/themes/${id}.css`, import.meta.url),
      "utf8",
    );
    const [light, dark] = css.split(
      `:where([data-dn-theme="${id}"][data-dn-color-mode="dark"]),`,
    );

    it.each([
      ["light", light, lightCanvas],
      ["dark", dark, darkCanvas],
    ])(
      "sets a recognizable %s palette with readable text and controls",
      (mode, styles, canvas) => {
        expect(styles).toContain(
          `:where([data-dn-theme="${id}"] [data-dn-color-mode="${mode}"])`,
        );
        const colors = new Map(
          Array.from(
            styles.matchAll(/--dn-color-([a-z0-9-]+): #([a-f0-9]{6});/g),
            ([, token, hex]) => [token, hex],
          ),
        );
        expect(colors.get("depth-1")).toBe(canvas);

        function expectContrast(foreground, background, minimum) {
          const ratio = contrast(
            colors.get(foreground),
            colors.get(background),
          );
          expect(
            ratio,
            `${foreground} on ${background}`,
          ).toBeGreaterThanOrEqual(minimum);
        }

        for (const depth of depths) {
          for (const text of ["text", "text-secondary", "text-tertiary"]) {
            expectContrast(text, `depth-${depth}`, 4.5);
          }
          expectContrast("focus", `depth-${depth}`, 3);
        }

        for (const state of enabledStates) {
          const token = `clickable-primary-${state}`;
          expectContrast(`${token}-foreground`, `${token}-background`, 4.5);
        }

        for (const status of ["destructive", "success", "warning"]) {
          expectContrast(`${status}-foreground`, `${status}-background`, 4.5);
        }
      },
    );
  });
}
