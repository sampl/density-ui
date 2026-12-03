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
  expect(item()).toMatch(/<img\b[\s\S]*class="example-list-item-copy"/);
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

test("one native link covers the complete row without an image overlay", () => {
  const source = item();
  expect(source).toContain("src={`/example-previews/${example.id}.png`}");
  expect(source).toContain("alt={`${example.title} interface`}");
  expect(source).toContain('loading="lazy"');
  expect(source).toContain("width={1200}");
  expect(source).toContain("height={675}");
  expect(source).not.toContain("ExampleRenderer");
  expect(source).not.toContain("InteractiveExampleWrapper");
  expect(source).not.toContain("client:");
  expect(source.match(/<a\b/g)).toHaveLength(1);
  expect(source).toMatch(
    /<a\b[^>]*class="example-list-item"[^>]*href=\{href\}[^>]*aria-label=\{example\.title\}>[\s\S]*<img\b[\s\S]*<h2\b[\s\S]*\{example\.summary\}[\s\S]*<\/a>/,
  );
  expect(source).not.toContain("example-list-item-preview-overlay");
  expect(source).not.toContain("example-list-item-preview-button");
  expect(source).not.toContain("onclick");
  expect(source).toMatch(
    /\.example-list-item:focus-visible\s*\{[^}]*outline: 2px solid var\(--accent\);/,
  );
});
