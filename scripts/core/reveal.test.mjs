import assert from "node:assert/strict";
import { test } from "vitest";
import { readFileSync } from "node:fs";

const revealStyles = readFileSync(
  new URL("../../src/core/styles/reveal.css", import.meta.url),
  "utf8",
);

test("reveal targets leave layout on hover-capable devices and return when revealed", () => {
  assert.match(
    revealStyles,
    /@media \(hover: hover\)[\s\S]*?\[data-dn-reveal\]:not\(:hover\):not\(:focus-within\)[\s\S]*?\[data-dn-reveal-target="hover"\][\s\S]*?display:\s*none !important;/,
  );
  assert.doesNotMatch(
    revealStyles,
    /\[data-dn-reveal\]:(?:hover|focus-within) \[data-dn-reveal-target="hover"\]/,
  );
  assert.doesNotMatch(
    revealStyles,
    /display:\s*(?:revert|initial|unset|block|inline|flex|grid)/,
  );
});

test("not-hover targets leave layout while their host is hovered or focus-within", () => {
  assert.match(
    revealStyles,
    /\[data-dn-reveal\]:hover \[data-dn-reveal-target="not-hover"\][\s\S]*?display:\s*none !important;/,
  );
  assert.match(
    revealStyles,
    /\[data-dn-reveal\]:focus-within \[data-dn-reveal-target="not-hover"\][\s\S]*?display:\s*none !important;/,
  );
});

test("reveal leaves targets visible on touch-first devices", () => {
  const hoverCapableStyles = revealStyles.match(
    /@media \(hover: hover\) \{([\s\S]*)\}/,
  )?.[1];

  assert.ok(hoverCapableStyles);
  assert.match(hoverCapableStyles, /display:\s*none !important;/);
  assert.doesNotMatch(
    revealStyles.replace(hoverCapableStyles, ""),
    /display:\s*none/,
  );
});
