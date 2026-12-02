import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const item = () =>
  readFileSync(new URL("./ExampleListItem.astro", import.meta.url), "utf8");

test("example rows show the name, description, and available comparisons", () => {
  expect(item()).toContain("{example.title}");
  expect(item()).toContain("{example.summary}");
  expect(item()).toMatch(/example\.comparators\?\.length/);
  expect(item()).toContain('Compare to: {example.comparators.join(", ")}');
});

test("rows place previews before copy and use a responsive 60/40 split", () => {
  expect(item()).toMatch(
    /<InteractiveExampleWrapper[\s\S]*<\/InteractiveExampleWrapper>[\s\S]*class="example-list-item-copy"/,
  );
  expect(item()).toContain(
    "grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);",
  );
  expect(item()).toMatch(
    /@media \(max-width: 760px\)[\s\S]*grid-template-columns: minmax\(0, 1fr\);/,
  );
});

test("each row has a top divider and aligns its copy with the preview top", () => {
  expect(item()).toMatch(/\.example-list-item\s*\{[^}]*align-items: start;/);
  expect(item()).toMatch(
    /\.example-list-item\s*\{[^}]*border-block-start: 1px solid var\(--border\);/,
  );
});

test("comparisons use the shared monospace eyebrow treatment", () => {
  expect(item()).toContain('class="example-list-item-comparators www-eyebrow"');
  expect(item()).toMatch(
    /\.example-list-item-comparators\s*\{\s*margin: 16px 0 0;\s*\}/,
  );
});

test("linked thumbnails preserve default palettes and chart hydration", () => {
  expect(item()).toMatch(
    /<InteractiveExampleWrapper\b[^>]*disableInteractions[^>]*previewHref=\{href\}[^>]*theme=\{example\.defaultTheme\}/,
  );
  expect(item()).toContain('presentation="thumbnail"');
  for (const id of [
    "home-automation",
    "metrics-dashboard",
    "stock-trading-tool",
  ]) {
    expect(item()).toContain(`example.id === "${id}"`);
  }
  expect(item()).toMatch(
    /\.example-list-item:hover :global\(\.component-example-preview-link\)/,
  );
  expect(item()).toMatch(
    /\.example-list-item:focus-within :global\(\.component-example-preview-link\)/,
  );
  expect(item()).toMatch(
    /\.example-list-item-copy a:focus-visible\s*\{[^}]*outline: 2px solid/,
  );
});
