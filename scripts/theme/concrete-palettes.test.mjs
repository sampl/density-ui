import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import postcss from "postcss";
import { expect, it } from "vitest";
import {
  densityThemes,
  densityThemeVariables,
} from "../../src/theme/index.mjs";
import { validateTheme } from "../../src/theme/validate.mjs";

// Effective token fingerprints record palette baselines while allowing aliases
// and omitted defaults to share the same values.
// The later item token is validated separately without changing that baseline.
const effectiveTokens = (css) => {
  const tokens = new Map();
  postcss.parse(css).walkDecls(({ prop, value }) => {
    if (prop.startsWith("--") && prop !== "--dn-color-item")
      tokens.set(prop, value.replace(/\s+/g, " ").trim());
  });
  for (const { name, fallbackTo, valueType } of densityThemeVariables) {
    if (
      valueType === "color" &&
      fallbackTo &&
      !name.includes("depth-stripe") &&
      !tokens.has(name)
    )
      tokens.set(name, `var(${fallbackTo})`);
  }
  const resolve = (name) =>
    tokens
      .get(name)
      ?.replace(/var\(\s*(--[\w-]+)\s*\)/g, (_, reference) =>
        resolve(reference),
      );
  return [...tokens.keys()].sort().map((name) => [name, resolve(name)]);
};

const originalPalettes = {
  "density-modern-light":
    "bf5fac07794336deb8efb1d08a3854d144c34f33a2f12743b599a972b1cce1f7",
  "density-modern-dark":
    "78d82e8429190ffa61cd2718caafd73a227c56d630a19052322b2fc5ce9b2c6a",
  "density-acid-dark":
    "7ecf47db64d7c4cdf5a4021021289048e51cfbf4939397bc983559d62f8db1d6",
  "density-one-dark-light":
    "d971a3af3cce781a272f76ee7ed61da23ae80ea112b1bf7be83520fba08b4e21",
  "density-one-dark-dark":
    "622e062f24f9727795384f0268be5492c0fe89caeddac3228f35cd96614d1c25",
  "density-solarized-light":
    "c3820d66f5892e0828baeb6d0bd67e967b05cbf373a2a72669eb9f5ba55cad68",
  "density-solarized-dark":
    "af49f0fdf930b186c6d3ef4c48f1badb1fe1f5b7048d10262cba6a413479d59b",
  "density-gruvbox-light":
    "6edf6424b32fd514da745c428c2d1c8d541252cdfbcd89faeef67cc8a13fd06c",
  "density-gruvbox-dark":
    "5068f2bded12f21635809f25d4377f58f0039c6439b04b77064661437fd0f1de",
  "density-dracula-light":
    "7dafc09a276c0f7c6e2dee564807d896019f2966b9eaf0c616a8459c6245ed61",
  "density-dracula-dark":
    "6cd09c58ea02e944eec01301d0daa4d17cb38d5d889d218e670daa2f4dbe393b",
  "density-catppuccin-light":
    "ce5e9b4f3748d288305503bcedc1e0cf4031aadfeec90cfc51d288b2af2136f2",
  "density-catppuccin-dark":
    "249f6b9cbadc5f45ca275bf4661cc24754a917ae926795cb9b17c93dfe4f9e18",
  "density-nord-light":
    "409aa143b933ac7569bdf45d0ffb1f64309c013fbed6c732f4188e6973e97a21",
  "density-nord-dark":
    "2a6de7ad0aacbf2e4b2691896ae5b3807fa3de0e4b3ce4716af4b79f873ef8aa",
  "density-redmond-95":
    "35d0162bf7caa080cb0ce8cfd88a5ee43335e8f57788d660079d1356db0a4be4",
};

it("exposes retained and dimensional palettes with one descriptive color mode", () => {
  expect(densityThemes.map(({ id }) => id).sort()).toEqual(
    [
      ...Object.keys(originalPalettes),
      "density-studio-light",
      "density-studio-dark",
      "density-sculpted-dark",
    ].sort(),
  );
  for (const theme of densityThemes) {
    expect(["light", "dark"]).toContain(theme.colorMode);
    expect(theme).not.toHaveProperty("colorModes");
    expect(Object.isFrozen(theme)).toBe(true);
  }
});

it.each(Object.entries(originalPalettes))(
  "%s retains its effective palette and is complete on its own",
  async (id, fingerprint) => {
    const css = await readFile(
      new URL(`../../src/theme/themes/${id}.css`, import.meta.url),
      "utf8",
    );
    const parsed = postcss.parse(css);
    const actual = createHash("sha256")
      .update(JSON.stringify(effectiveTokens(css)))
      .digest("hex");
    expect(actual).toBe(fingerprint);
    expect(css).not.toContain("data-dn-color-mode");
    expect(css).not.toContain("@import");
    const theme = densityThemes.find((theme) => theme.id === id);
    expect(css).toContain(`color-scheme: ${theme.colorMode};`);
    const report = validateTheme(css, { theme: id });
    expect(report.valid).toBe(true);
    expect(report.themes).toEqual([{ id }]);
    parsed.walkRules(({ selector }) => {
      const expected =
        id === "density-modern-light"
          ? ':where(:root:not([data-dn-theme])),\n:where([data-dn-theme="density-modern-light"])'
          : `:where([data-dn-theme="${id}"])`;
      expect(selector).toBe(expected);
    });
  },
);

it("removes Acid light while retaining the original Acid dark identity and export", async () => {
  expect(densityThemes.find(({ id }) => id === "density-acid-dark")).toEqual({
    id: "density-acid-dark",
    name: "Acid dark",
    colorMode: "dark",
  });
  expect(densityThemes.some(({ id }) => id === "density-acid-light")).toBe(
    false,
  );
  const manifest = JSON.parse(
    await readFile(new URL("../../package.json", import.meta.url), "utf8"),
  );
  expect(manifest.exports["./themes/density-acid-dark.css"]).toBe(
    "./dist/themes/density-acid-dark.css",
  );
  expect(manifest.exports).not.toHaveProperty(
    "./themes/density-acid-light.css",
  );
  const aggregate = await readFile(
    new URL("../../src/theme/themes.css", import.meta.url),
    "utf8",
  );
  expect(aggregate).not.toContain("density-acid-light");
  await expect(
    readFile(
      new URL("../../src/theme/themes/density-acid-light.css", import.meta.url),
    ),
  ).rejects.toMatchObject({ code: "ENOENT" });
  expect(
    densityThemes.filter(({ colorMode }) => colorMode === "light"),
  ).toHaveLength(9);
  expect(
    densityThemes.filter(({ colorMode }) => colorMode === "dark"),
  ).toHaveLength(10);
});
