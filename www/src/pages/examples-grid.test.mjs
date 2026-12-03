import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

test("the examples index and More examples use one shared row per example", () => {
  for (const path of ["./examples.astro", "./examples/[id].astro"]) {
    const page = readFileSync(new URL(path, import.meta.url), "utf8");
    expect(page).toContain("<ExampleListItem example={");
    expect(page).toMatch(
      /\.examples-grid\s*\{[^}]*grid-template-columns: minmax\(0, 1fr\);/,
    );
    expect(page).not.toContain("EXAMPLES_PER_ROW");
  }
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
