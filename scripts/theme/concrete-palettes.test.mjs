import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import postcss from "postcss";
import { expect, it } from "vitest";
import { densityThemes } from "../../src/theme/index.mjs";
import { validateTheme } from "../../src/theme/validate.mjs";

// Token fingerprints captured before splitting the existing palettes. Native
// color-scheme and selector changes must not silently change authored values.
// The later item token is validated separately without changing that baseline.
const originalPalettes = {
  "density-modern-light":
    "4f4dd60c99d68a9eacc63bf05e004980ff93e904f652a3e1f253dec481bcb35d",
  "density-modern-dark":
    "64f91d50b85c23adca1efaad70fbb6cac65893719caee5c01e8b80360a56387b",
  "density-acid-dark":
    "cfe5dca04dd0a81900a626f31f8cfb1978e56b03134467097ccd181ffcd95042",
  "density-one-dark-light":
    "d79f7dce17e5f799b182d23f61a69696563b456fa816da1f06152c305511284a",
  "density-one-dark-dark":
    "b88c3b745fa98bcbfe089c94d5176f6fe2b7b09ab6c60706d8dd597bcee0aec2",
  "density-solarized-light":
    "65a6033b0471bad564db354d55bb6612c92118e618c644a9c92401f205c9d8e4",
  "density-solarized-dark":
    "807f002ea11730d7b2d80e23534d32a72b54e8ccdc5fd972914055ec8d27a5c5",
  "density-gruvbox-light":
    "a2eb6c9107f67711d3d7935fc183ba5df6ccbf88e6616ce5e237502e2ee64681",
  "density-gruvbox-dark":
    "2fc2c73894f1c538322ee35af3326df8ef49da392e09a6496b6657769861d314",
  "density-dracula-light":
    "b8f06171373d8b009ee0648e31846c1728854c5ce1cb7d6bd5a6f8fa6f29da6b",
  "density-dracula-dark":
    "6b8a34ab20b5256d728e24eb20344426056702497e8713e2249c4520c1502956",
  "density-catppuccin-light":
    "dcee07f97aeaaa41c7a0c7e940d4a72275d28f4e5a01d8299c485f6b215af53e",
  "density-catppuccin-dark":
    "9aaee869339f430dea259f523bb44443940b2980c8bf7fe171d5e7016da80682",
  "density-nord-light":
    "73c6ee66fbcfc19a1f36d7c922c7f3d2eaeef79a1436d658fe77d891b1844465",
  "density-nord-dark":
    "ab90ed2686f30ef8b43f8e8362ef2c0012471d5364e63273bc12ae100323c60b",
  "density-redmond-95":
    "a19cc5d752bce03f3a1f5851fcca0b756dbaf84d726938ae3d1f88407c7ec22a",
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
  "%s retains every original token and is complete on its own",
  async (id, fingerprint) => {
    const css = await readFile(
      new URL(`../../src/theme/themes/${id}.css`, import.meta.url),
      "utf8",
    );
    const tokens = new Map();
    const parsed = postcss.parse(css);
    parsed.walkDecls(({ prop, value }) => {
      if (prop.startsWith("--") && prop !== "--dn-color-item")
        tokens.set(prop, value.replace(/\s+/g, " ").trim());
    });
    const actual = createHash("sha256")
      .update(
        JSON.stringify([...tokens].sort(([a], [b]) => a.localeCompare(b))),
      )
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
