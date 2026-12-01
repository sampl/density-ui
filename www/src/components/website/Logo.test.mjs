import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const readComponent = (name) =>
  readFileSync(new URL(`./${name}.astro`, import.meta.url), "utf8");

test("the header and footer share the logo's plain Alpha label", () => {
  expect(readComponent("SiteNav")).toMatch(/<Logo\b/);
  expect(readComponent("SiteFooter")).toMatch(/<Logo\b/);
  const logo = readComponent("Logo");
  // The link wraps both the wordmark and the Alpha label.
  expect(logo).toMatch(
    /<a\s+aria-label="Density"\s+class:list=\{\["logo-brand", "logo-link"[\s\S]*?<span class="logo-status">Alpha<\/span>\s*<\/a>/,
  );
  expect(logo).toMatch(
    /\.logo-status\s*\{\s*color: var\(--subtle\);[^}]*font-family: var\(--font-mono-display\);/,
  );
});

test("the text wordmark uses the locally hosted DINish Black face", () => {
  const logo = readComponent("Logo");
  const styles = readFileSync(
    new URL("../../styles/global.css", import.meta.url),
    "utf8",
  );
  expect(logo).toMatch(
    /\.logo-word\s*\{[^}]*font-family: DINish, var\(--font-family-body\);[^}]*font-weight: 900;/,
  );
  expect(styles).toMatch(
    /@font-face\s*\{[^}]*font-family: DINish;[^}]*dinish\/normal-900\.woff2[^}]*font-weight: 900;/,
  );
});

test("the default wordmark is the DINish Black name outlined as SVG", () => {
  const logo = readComponent("Logo");
  expect(logo).toContain(
    'import wordmarkMarkup from "./logo-wordmark.svg?raw";',
  );
  expect(logo).toMatch(/const LOGO_VARIANT = "wordmark" as LogoVariant;/);
  const wordmark = readFileSync(
    new URL("./logo-wordmark.svg", import.meta.url),
    "utf8",
  );
  expect(wordmark).toContain('fill="currentColor"');
});
