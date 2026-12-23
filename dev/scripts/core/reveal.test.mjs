import assert from "node:assert/strict";
import { test } from "vitest";
import { readFileSync } from "node:fs";

const revealStyles = readFileSync(
  new URL("../../../src/core/styles/reveal.css", import.meta.url),
  "utf8",
);

test("reveal targets leave layout on hover-capable devices and return when revealed", () => {
  const hiddenHoverStyles = revealStyles.match(
    /@media \(hover: hover\)[\s\S]*?\[data-dn-reveal\]:not\(:hover\):not\(:focus-within\)\s*\[data-dn-reveal-target="hover"\]:not\(\[data-dn-reveal-layout="reserve"\]\)\s*\)\s*\{([^}]*)\}/,
  )?.[1];

  assert.ok(hiddenHoverStyles);
  assert.match(hiddenHoverStyles, /position:\s*absolute !important;/);
  assert.doesNotMatch(
    hiddenHoverStyles,
    /display:\s*none|visibility:\s*hidden/,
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

test("all hidden hover targets are clipped and remain keyboard reachable", () => {
  const hiddenHoverStyles = revealStyles.match(
    /@media \(hover: hover\)[\s\S]*?\[data-dn-reveal\]:not\(:hover\):not\(:focus-within\)\s*\[data-dn-reveal-target="hover"\]\s*\)\s*\{([^}]*)\}/,
  )?.[1];

  assert.ok(hiddenHoverStyles);
  assert.match(hiddenHoverStyles, /clip-path:\s*inset\(50%\) !important;/);
  assert.match(hiddenHoverStyles, /pointer-events:\s*none !important;/);
  assert.doesNotMatch(
    hiddenHoverStyles,
    /position:\s*absolute|display:\s*none|visibility:\s*hidden/,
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
    /display:\s*none|clip-path:/,
  );
});

test("reveal motion is optional and defers layout removal until the fade finishes", () => {
  assert.match(
    revealStyles,
    /@supports \(transition-behavior: allow-discrete\)/,
  );
  assert.match(revealStyles, /\(prefers-reduced-motion: no-preference\)/);
  assert.match(
    revealStyles,
    /opacity 140ms cubic-bezier\(0\.2, 0\.8, 0\.2, 1\)/,
  );
  assert.match(revealStyles, /opacity 100ms cubic-bezier\(0\.4, 0, 1, 1\)/);
  assert.match(revealStyles, /position 0s 100ms allow-discrete/);
  assert.match(revealStyles, /display 0s 100ms allow-discrete/);
  assert.match(revealStyles, /@starting-style/);
});
