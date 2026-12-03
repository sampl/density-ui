import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const badge = read("./ComingSoonBadge.astro");

test("docs titles and navigation reuse the same status badge", () => {
  for (const path of ["./DocsContent.astro", "./DocsSidebar.astro"]) {
    expect(read(path)).toContain('import ComingSoonBadge from "');
    expect(read(path)).toMatch(/<ComingSoonBadge label=/);
  }
});

test("the shared badge keeps body typography and normal tracking inside headings", () => {
  expect(badge).toContain("font-family: var(--font-family-body);");
  expect(badge).toContain("font-weight: 400;");
  expect(badge).toContain("letter-spacing: normal;");
});
