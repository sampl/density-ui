import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const prose = readFileSync(new URL("./Prose.astro", import.meta.url), "utf8");

test("docs and blog text links inherit text color and use dotted underlines", () => {
  expect(prose).toMatch(
    /\n    :is\(p, li, td, th\) a\[href\]:not\(\[class\]\)\s*\{[^}]*color: inherit;[^}]*text-decoration: underline dotted;/,
  );
  expect(prose).toContain("@scope (.prose) to ([data-prose-exclude])");
  expect(prose).not.toContain(
    ':scope[data-prose-variant="docs"] :is(p, li, td, th) a',
  );
});

test("hover and keyboard focus give article text links primary contrast", () => {
  expect(prose).toMatch(
    /a\[href\]:not\(\[class\]\):is\(:hover, :focus-visible\)\s*\{[^}]*color: var\(--text\);/,
  );
  expect(prose).toMatch(
    /a\[href\]:not\(\[class\]\):focus-visible\s*\{[^}]*outline: 2px solid currentColor;[^}]*outline-offset: 2px;/,
  );
});
