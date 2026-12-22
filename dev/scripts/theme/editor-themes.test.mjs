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
for (const [name, [lightCanvas, darkCanvas]] of Object.entries(themes)) {
  describe(name, () => {
    it.each([
      ["light", lightCanvas],
      ["dark", darkCanvas],
    ])("keeps a recognizable %s palette anchor", (mode, canvas) => {
      const id = `density-${name}-${mode}`;
      const styles = readFileSync(
        new URL(`../../../src/theme/themes/${id}.css`, import.meta.url),
        "utf8",
      );
      expect(styles).toContain(`:where([data-dn-theme="${id}"])`);
      const colors = new Map(
        Array.from(
          styles.matchAll(/--dn-color-([a-z0-9-]+): #([a-f0-9]{6});/g),
          ([, token, hex]) => [token, hex],
        ),
      );
      // A lighter canvas can move the editor's original anchor into a recess.
      expect(
        [-2, -1, 0, 1, 2].map((depth) => colors.get(`depth-${depth}`)),
      ).toContain(canvas);
    });
  });
}
