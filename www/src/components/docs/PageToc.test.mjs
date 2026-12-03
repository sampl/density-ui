import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

test("table of contents keeps its accessible name without a visible label", () => {
  const toc = readFileSync(new URL("./PageToc.astro", import.meta.url), "utf8");
  expect(toc).toContain('aria-label="Contents"');
  expect(toc).not.toContain("page-toc-title");
  expect(toc).toContain("href={`#${heading.slug}`}");
  expect(toc).toContain("heading.depth === 2");
});
