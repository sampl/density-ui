import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { validateTheme } from "../../src/theme/validate.mjs";

// cspell:ignore fafafa eceff
const themes = {
  "one-dark": ["fafafa", "282c34"],
  solarized: ["fdf6e3", "002b36"],
  gruvbox: ["fbf1c7", "282828"],
  dracula: ["faf8fd", "282a36"],
  catppuccin: ["eff1f5", "1e1e2e"],
  nord: ["eceff4", "2e3440"],
};
for (const [name, [lightCanvas, darkCanvas]] of Object.entries(themes)) {
  describe(name, () => {
    const id = `density-${name}`;
    const css = readFileSync(
      new URL(`../../src/theme/themes/${id}.css`, import.meta.url),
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

        const report = validateTheme(css, { mode, theme: id });
        expect(report.findings).toEqual([]);
      },
    );
  });
}
