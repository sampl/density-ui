import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const readComponent = (name) =>
  readFileSync(new URL(`./${name}.astro`, import.meta.url), "utf8");

test("the header and footer share the logo's neutral Alpha badge", () => {
  expect(readComponent("SiteNav")).toMatch(/<Logo\b/);
  expect(readComponent("SiteFooter")).toMatch(/<Logo\b/);
  const logo = readComponent("Logo");
  expect(logo).toMatch(/\)\s*\}\s*<span class="logo-status">Alpha<\/span>/);
  expect(logo).toMatch(
    /\.logo-status\s*\{[^}]*background: var\(--surface\);[^}]*color: var\(--muted\);/,
  );
});
