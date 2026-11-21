import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const card = readFileSync(new URL("./CardLink.astro", import.meta.url), "utf8");

test("full-app cards hide the arrow and round the preview", () => {
  expect(card).toMatch(/example && "example-card-app"/);
  expect(card).toMatch(/!example && icon !== false/);
  expect(card).toMatch(
    /\.example-card-app \.example-card-media\s*\{[^}]*border-radius: 8px;/,
  );
});

test("only standard link cards render descriptive text", () => {
  expect(card).toMatch(
    /const cardText = example \? undefined : \(text \?\? summary\);/,
  );
  expect(card).toMatch(
    /\{cardText && <span class="example-card-text">\{cardText\}<\/span>\}/,
  );
});

test("card descriptions use the same muted color as docs prose", () => {
  expect(card).toMatch(/\.example-card-text\s*\{[^}]*color: var\(--muted\);/);
});

test("hovering anywhere on a full-app card reveals its preview overlay", () => {
  expect(card).toMatch(/previewHref=\{cardHref\}/);
  expect(card).toMatch(
    /\.example-card-app:hover :global\(\.component-example-preview-link\)[^{]*\{\s*opacity: 1;/,
  );
});

test("full-app thumbnails use the example's theme and color mode", () => {
  expect(card).toMatch(
    /<InteractiveExampleWrapper\b[^>]*\btheme=\{example\.defaultTheme\.themeId\}[^>]*\bcolorMode=\{example\.defaultTheme\.colorMode\}/,
  );
});

test("full-app card captions use margin and lift on card hover", () => {
  expect(card).toMatch(
    /\.example-card-app \.example-card-link\s*\{[^}]*margin-top:[^;]+;\s*padding: 0;/,
  );
  expect(card).toMatch(
    /\.example-card-app:hover \.example-card-link > \*\s*\{[^}]*transform: translateY\(-/,
  );
});
