import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const images = () =>
  readFileSync(new URL("./ComparisonImages.astro", import.meta.url), "utf8");

test("comparison images have product names, alt text, and a decorative versus badge", () => {
  expect(images()).toContain("alt={product.alt}");
  expect(images()).toContain("{product.name}");
  expect(images()).toContain(
    '<span class="comparison-versus" aria-hidden="true">vs</span>',
  );
  expect(images()).not.toContain("subtitle");
});

test("screenshots share square-cornered frames and stack with versus between them", () => {
  expect(images()).toContain("aspect-ratio: 16 / 10;");
  expect(images()).toContain("border-radius: 0;");
  expect(images()).toMatch(
    /@media \(max-width: 640px\)[\s\S]*grid-template-columns: minmax\(0, 1fr\);/,
  );
});
