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
