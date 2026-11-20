import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const feature = readFileSync(
  new URL("./FeatureBlock.astro", import.meta.url),
  "utf8",
);
const homepage = readFileSync(
  new URL("../../pages/index.astro", import.meta.url),
  "utf8",
);

test("the image only bleeds in tall desktop feature blocks that opt in", () => {
  expect(feature).toMatch(/"feature-image-bleed": bleedImage/);
  expect(feature).toMatch(
    /@media \(min-width: 900px\)[\s\S]*\.feature-image-bleed\s*\{[^}]*min-block-size: 600px;/,
  );
  expect(feature).toMatch(
    /\.feature-image-bleed \.feature-image\s*\{[^}]*inline-size: auto;[^}]*block-size: 100%;/,
  );
});

test("bleeding images meet at the midpoint, with spacing on the copy side", () => {
  expect(feature).toMatch(
    /\.feature-image-bleed\s*\{[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);[^}]*column-gap: 0;/,
  );
  expect(feature).toMatch(
    /\.feature-image-bleed \.feature-image\s*\{[^}]*inset-inline-end: 0;/,
  );
  expect(feature).toMatch(
    /\.feature-image-bleed\.feature-image-end \.feature-image\s*\{[^}]*inset-inline-start: 0;[^}]*inset-inline-end: auto;/,
  );
  expect(feature).toMatch(
    /\.feature-image-bleed \.feature-copy\s*\{[^}]*padding-inline-start: var\(--feature-copy-gap\);/,
  );
  expect(feature).toMatch(
    /\.feature-image-bleed\.feature-image-end \.feature-copy\s*\{[^}]*padding-inline: 0 var\(--feature-copy-gap\);/,
  );
});

test("homepage desktop feature fades appear only in dark mode at the outer page edge", () => {
  expect(homepage).toMatch(
    /@media \(min-width: 900px\) \{\s*main \{\s*container-type: inline-size;/,
  );
  expect(homepage).toMatch(
    /:global\(html\[data-site-color-mode="dark"\]\) main > :global\(\.homepage-feature \.feature-image-bleed \.feature-image\)\s*\{[^}]*mask-size: 50cqi 100%;[^}]*mask-position: right center;[^}]*mask-repeat: no-repeat;/,
  );
  expect(homepage).toMatch(
    /:global\(html\[data-site-color-mode="dark"\]\) main > :global\(\.homepage-feature \.feature-image-bleed\.feature-image-end \.feature-image\)\s*\{[^}]*--feature-fade-direction: to right;[^}]*mask-position: left center;/,
  );
});

test("the homepage dashboard uses a half-width fade that keeps the edge visible", () => {
  expect(homepage).toMatch(
    /:global\(\.homepage-feature-metrics \.feature-image\)\s*\{[^}]*--feature-fade-width-scale: 0\.5;[^}]*--feature-fade-edge: rgb\(0 0 0 \/ 50%\);/,
  );
  expect(homepage).toContain("var(--feature-fade-width-scale, 1)");
  expect(homepage).toContain("var(--feature-fade-edge, transparent)");
});
