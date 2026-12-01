import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const header = readFileSync(
  new URL("./SiteNav.astro", import.meta.url),
  "utf8",
);

test("search, GitHub, and the primary action share the header actions with the mobile toggle", () => {
  expect(header.match(/<DocsSearchPalette\b/g)).toHaveLength(1);
  expect(header).toMatch(
    /class="site-header-actions">\s*<DocsSearchPalette\b[^>]*>[\s\S]*?href=\{githubHref\}[\s\S]*?href=\{primaryActionHref\}[\s\S]*?<MobileSiteNav\b/,
  );
  expect(header).toMatch(
    /const githubHref = "https:\/\/github\.com\/sampl\/density-ui";/,
  );
  expect(header).toMatch(/const primaryActionHref = "\/contact\/";/);
  expect(header).toMatch(
    /@media \(max-width: 960px\)[\s\S]*?\.site-nav\s*\{\s*display: none;\s*\}[\s\S]*?\.mobile-site-nav\)\s*\{\s*display: block;/,
  );
});

test("the primary navigation links to Blog before Pricing", () => {
  expect(header).toMatch(
    /const primaryNavigationItems = \[[^\]]*\{ title: "Blog", href: "\/blog\/" \},\s*\{ title: "Pricing", href: "\/pricing\/" \}/,
  );
});

test("the GitHub link opens in a new tab", () => {
  expect(header).toMatch(
    /href=\{githubHref\}\s*target="_blank"\s*rel="noopener noreferrer"/,
  );
});

test("one indicator slides behind nav links instead of per-link hover backgrounds", () => {
  expect(header).toContain(
    '<span class="site-nav-indicator" aria-hidden="true" data-site-nav-indicator></span>',
  );
  expect(header).toContain(
    'import { initializeNavIndicator } from "./navIndicator";',
  );
  const button = readFileSync(
    new URL("./SiteNavButton.astro", import.meta.url),
    "utf8",
  );
  expect(button).not.toMatch(/\.site-nav-button[^{]*\{[^}]*background/);
});
