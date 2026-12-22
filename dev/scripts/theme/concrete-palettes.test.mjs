import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import postcss from "postcss";
import { expect, it } from "vitest";
import {
  densityThemes,
  densityThemeVariables,
} from "../../../src/theme/index.mjs";
import { validateTheme } from "../../../src/theme/validate.mjs";

// Effective token fingerprints record palette baselines while allowing aliases
// and omitted defaults to share the same values.
// The later item token is validated separately without changing that baseline.
// Placeholder colors also have separate fixtures and were added after this baseline.
// The outer depths and their stripes are covered by the depth catalog tests.
const laterTokens = new Set([
  "--dn-color-item",
  "--dn-color-text-placeholder",
  "--dn-color-depth--3",
  "--dn-color-depth-3",
  "--dn-color-depth-stripe--3",
  "--dn-color-depth-stripe-3",
]);
const effectiveTokens = (css) => {
  const tokens = new Map();
  postcss.parse(css).walkDecls(({ prop, value }) => {
    if (prop.startsWith("--") && !laterTokens.has(prop))
      tokens.set(prop, value.replace(/\s+/g, " ").trim());
  });
  for (const { name, fallbackTo, valueType } of densityThemeVariables) {
    if (
      valueType === "color" &&
      fallbackTo &&
      !laterTokens.has(name) &&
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
    "2bb84ba6c95bfcac278657e7d8bf6839b4cd8773913ebac93e2c7b06103b98e1",
  "density-modern-dark":
    "b2e273d2fcac768365b55046a2a54cd02467582453340ba8ff94f0027402608e",
  "density-acid-dark":
    "23ad397de18052b0f6ac6a0d51896cd5877a65fdf9a33bf703899d727f3de3c1",
  "density-one-dark-light":
    "1941e8557ac2fcac2f4627af1c88d6ebea6c9c05418f3cd0da088fb7c9bd691a",
  "density-one-dark-dark":
    "2eadd9dd3f9470e003a4e40004e6b2b05e98fe96ef25b5762024936f184f4356",
  "density-solarized-light":
    "737cdf86686f4dbf122ea5908292bcf390834c7db201b58242773e58d288a3cd",
  "density-solarized-dark":
    "c85319a5bc3eafded0a75045ddc11bf8db03d358013d516a48752ecc5b9b403d",
  "density-gruvbox-light":
    "5567c4964a64a1aa397cbe27de4c694b10772bd268352d4feee8b77a654cbbf4",
  "density-gruvbox-dark":
    "46cecfd75d60ab9d49ebb1679b5dd4e905811a94341b224c0a3e4fefbc3d4ee5",
  "density-dracula-light":
    "d0b707e4efb0f0c3242fe78aca01588a30bf603380fa3c1425719fe0f008b01a",
  "density-dracula-dark":
    "a27ebed83c3e7cdfc613c6f033c6e3e2278bb02cfef2ad7214ce1a0f62619a65",
  "density-catppuccin-light":
    "57c818d66aa7bcb2d1bb892e69bfdb20c0b33b385c3efdc45a24b92fedcca780",
  "density-catppuccin-dark":
    "283460e233c98470fdda8f9b9c6b96f5030730421bb1602ecb3b1261c5512759",
  "density-nord-light":
    "4fc4debf78959549e3ba7edef4aa637fc62539bdf82e829bb3bf7316c410f9e9",
  "density-nord-dark":
    "31ff28ab8f51ac1b35fa9fd76a41ef1d102515e75268bf86ed9acf8976339b5c",
  "density-redmond-95":
    "738e8dd1e3b634956bf0cd7188b6acce971424ea7217d13313e327370436ae62",
};

it("exposes retained and dimensional palettes with one descriptive color mode", () => {
  expect(densityThemes.map(({ id }) => id).sort()).toEqual(
    [
      ...Object.keys(originalPalettes),
      "density-studio-light",
      "density-studio-dark",
      "density-sculpted-dark",
      "density-onyx-dark",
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
      new URL(`../../../src/theme/themes/${id}.css`, import.meta.url),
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
    name: "Acid",
    colorMode: "dark",
  });
  expect(densityThemes.some(({ id }) => id === "density-acid-light")).toBe(
    false,
  );
  const manifest = JSON.parse(
    await readFile(new URL("../../../package.json", import.meta.url), "utf8"),
  );
  expect(manifest.exports["./themes/density-acid-dark.css"]).toBe(
    "./dist/themes/density-acid-dark.css",
  );
  expect(manifest.exports).not.toHaveProperty(
    "./themes/density-acid-light.css",
  );
  const aggregate = await readFile(
    new URL("../../../src/theme/themes.css", import.meta.url),
    "utf8",
  );
  expect(aggregate).not.toContain("density-acid-light");
  await expect(
    readFile(
      new URL(
        "../../../src/theme/themes/density-acid-light.css",
        import.meta.url,
      ),
    ),
  ).rejects.toMatchObject({ code: "ENOENT" });
  expect(
    densityThemes.filter(({ colorMode }) => colorMode === "light"),
  ).toHaveLength(9);
  expect(
    densityThemes.filter(({ colorMode }) => colorMode === "dark"),
  ).toHaveLength(11);
});
