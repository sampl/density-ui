import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

test("the shared search is visible alongside the mobile navigation toggle", () => {
  const header = readFileSync(
    new URL("./SiteNav.astro", import.meta.url),
    "utf8",
  );

  expect(header.match(/<DocsSearchPalette\b/g)).toHaveLength(1);
  expect(header).toMatch(
    /class="site-header-navigation">\s*<DocsSearchPalette\b[^>]*>\s*<nav\b[^>]*>[\s\S]*?<\/nav>\s*<MobileSiteNav\b/,
  );
  expect(header).toMatch(
    /@media \(max-width: 760px\)[\s\S]*?\.site-nav\s*\{\s*display: none;\s*\}[\s\S]*?\.mobile-site-nav\)\s*\{\s*display: block;/,
  );
});
