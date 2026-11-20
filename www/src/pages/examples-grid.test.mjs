import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

test("the examples grid uses the page's editable column limit", () => {
  const page = readFileSync(
    new URL("./examples.astro", import.meta.url),
    "utf8",
  );

  expect(page).toMatch(/const EXAMPLES_PER_ROW: 2 \| 3 = [23];/);
  expect(page).toContain('style={{ "--examples-per-row": EXAMPLES_PER_ROW }}');
  expect(page).toContain("/ var(--examples-per-row)");
});

test("the homepage example fade scales with the grid and keeps links accessible", () => {
  const page = readFileSync(new URL("./index.astro", import.meta.url), "utf8");

  expect(page).toMatch(
    /<div class="examples-grid">[\s\S]*?<\/div>\s*<a class="www-button all-examples-link" href="\/examples\/">/,
  );
  expect(page).toContain("var(--homepage-examples-row-height) * 1.25");
  expect(page).toMatch(
    /\.homepage-examples-preview::after\s*\{[^}]*background: var\(--last-row-fade\);[^}]*pointer-events: none;/,
  );
  expect(page).toMatch(
    /\.example-card:is\(:hover, :focus-within\)\)\s*\{\s*z-index: 2;/,
  );
});
