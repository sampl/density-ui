import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const header = readFileSync(
  new URL("./SiteNav.astro", import.meta.url),
  "utf8",
);

const visibleHeader = header.replace(/\{\/\*[\s\S]*?\*\/\}/g, "");

test("the header fade extends below the bar without intercepting page interactions", () => {
  expect(header).toMatch(
    /\.site-header::before,\s*\.site-header::after\s*\{[^}]*inset: 0 0 -30%;[^}]*pointer-events: none;/,
  );
  expect(header).toMatch(
    /\.site-header::after\s*\{[^}]*background: linear-gradient\(/,
  );
  expect(header).toMatch(/\.site-header\s*\{[^}]*position: sticky;/);
});

test("search and the primary action share the header actions with the mobile toggle", () => {
  expect(header.match(/<DocsSearchPalette\b/g)).toHaveLength(1);
  expect(visibleHeader).toMatch(
    /class="site-header-actions">\s*<DocsSearchPalette\b[^>]*>[\s\S]*?href=\{primaryActionHref\}[\s\S]*?<MobileSiteNav\b/,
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

test("the GitHub icon stays hidden until launch", () => {
  expect(visibleHeader).not.toContain('aria-label="Density on GitHub');
  expect(header).toContain(
    'aria-label="Density on GitHub (opens in a new tab)"',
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
