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

test("the homepage lists every public example as a linked cell", () => {
  const page = readFileSync(new URL("./index.astro", import.meta.url), "utf8");

  expect(page).toMatch(
    /const exampleLinks = examples\.map\(\(example\) => \(\{\s*title: example\.title,\s*description: example\.summary,\s*href: `\/examples\/\$\{example\.id\}\/`,/,
  );
  expect(page).toMatch(
    /links=\{\[\{ href: "\/examples\/", label: "See all examples", arrow: true \}\]\}\s*>\s*<LinkGrid items=\{exampleLinks\} \/>/,
  );
});
