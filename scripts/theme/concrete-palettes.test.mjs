import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import postcss from "postcss";
import { expect, it } from "vitest";
import {
  densityThemes,
  densityThemeVariables,
} from "../../src/theme/index.mjs";
import { validateTheme } from "../../src/theme/validate.mjs";

// Effective token fingerprints retain the original palettes while allowing aliases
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
    "adb60818f354db7490f107d84722f4b51769c79bcc72e41f84e5911441e259dd",
  "density-modern-dark":
    "b5e90ecc26268bc97be2ef6b60f6c53bf5071be9818d8a9c6bab659c72815e09",
  "density-acid-dark":
    "426df1ae66f892e3d20307326b29eac2f8926f085987cb526a8cddf3a909d6bc",
  "density-one-dark-light":
    "aef4ec74ee191c93dea6b5564f137f3502c79cf1a5f90acc5f9422a931d47f4d",
  "density-one-dark-dark":
    "a4e8a61aa0e9bde715261af8ee2c5d328e328bb3e330fad5a1865434817006b3",
  "density-solarized-light":
    "a43c97b3f6e75882df6aadb09d3e56eb72337d397d33977aa35857dafb21bbf3",
  "density-solarized-dark":
    "75b6cb07a45d176a4aeffdd9060febf11a9c2182f71fb4f825d3cace86a8c3ab",
  "density-gruvbox-light":
    "a0a6a998ed07b24e39cab803988e07613b8ae3150edc946428319e046155f36d",
  "density-gruvbox-dark":
    "d9a565daec63f66a21a5b9a2ac9ee87a3a87371b27b00d0b6a2e6694100d4f64",
  "density-dracula-light":
    "d04eb51efec03e3fef05e75fdbde3a57f188b9dcc35699240c435703b40cdd23",
  "density-dracula-dark":
    "3de211c7cb2d396f4458e9c1e1033aec247ea768f4d24a90bcbccc3df5cba588",
  "density-catppuccin-light":
    "3111897c24fccf350568ecfb9c152bc74156fb9930ffe96a38fed7f6f04d61f6",
  "density-catppuccin-dark":
    "f367691c15db97229409c8acb4216a61cc8ab9b1aecf6fcd37255f2bba2cb739",
  "density-nord-light":
    "037ff82a9e0bc1694d290ab52f0f802f1f76f966a78a752dbf37066709aace8b",
  "density-nord-dark":
    "2f4fd3fd29f0451bfcf4c4bcc0cb5303c1b0bf4bea72d78b802d45431ba74d6b",
  "density-redmond-95":
    "dbc46721b697f7878bc2d694a6cbe3046604916ef12e615a4caab9782a3fd74c",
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
