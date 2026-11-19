import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const header = readFileSync(
  new URL("./SiteNav.astro", import.meta.url),
  "utf8",
);

test("the shared search is visible alongside the mobile navigation toggle", () => {
  expect(header.match(/<DocsSearchPalette\b/g)).toHaveLength(1);
  expect(header).toMatch(
    /class="site-header-navigation">\s*<DocsSearchPalette\b[^>]*>\s*<nav\b[^>]*>[\s\S]*?<\/nav>\s*<MobileSiteNav\b/,
  );
  expect(header).toMatch(
    /@media \(max-width: 760px\)[\s\S]*?\.site-nav\s*\{\s*display: none;\s*\}[\s\S]*?\.mobile-site-nav\)\s*\{\s*display: block;/,
  );
});

test("the primary navigation links to Blog before Pricing", () => {
  expect(header).toMatch(
    /const primaryNavigationItems = \[[^\]]*\{ title: "Blog", href: "\/blog\/" \},\s*\{ title: "Pricing", href: "\/pricing\/" \}/,
  );
});
