import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const physicalTabStyles = readFileSync(
  new URL("../src/presentation-physical-tab.css", import.meta.url),
  "utf8",
);
const underlineTabStyles = readFileSync(
  new URL("../src/presentation-underline-tabs.css", import.meta.url),
  "utf8",
);
const densityStyles = readFileSync(
  new URL("../src/index.css", import.meta.url),
  "utf8",
);

test("tab presentations are included in Density's global styles", () => {
  assert.match(densityStyles, /@import "\.\/presentation-physical-tab\.css";/);
  assert.match(
    densityStyles,
    /@import "\.\/presentation-underline-tabs\.css";/,
  );
});

test("physical tab strips default to no gap while respecting an explicit gap", () => {
  assert.match(
    physicalTabStyles,
    /\[data-dn-presentation="physical-tabs"\]:not\(\[data-dn-gap\]\)[\s\S]*?gap:\s*0;/,
  );
  assert.doesNotMatch(
    physicalTabStyles,
    /\[data-dn-presentation="physical-tabs"\]\)\s*\{[^}]*?gap:/,
  );
});

test("physical tab strips default to no padding while respecting an explicit padding", () => {
  assert.match(
    physicalTabStyles,
    /:where\(\[data-dn-presentation="physical-tabs"\]\)\s*\{[\s\S]*?padding:\s*var\(--dn-size-padding\);/,
  );
  assert.match(
    physicalTabStyles,
    /\[data-dn-presentation="physical-tabs"\]:not\(\[data-dn-padding\]\)\s*\{[\s\S]*?padding:\s*0;/,
  );
});

test("tab controls use fixed-height padding independently from their wrappers", () => {
  const controlPadding =
    /padding:\s*0\s+calc\(var\(--dn-size-current-height\)\s*\*\s*0\.3125\);/;

  assert.match(physicalTabStyles, controlPadding);
  assert.match(underlineTabStyles, controlPadding);
  assert.doesNotMatch(
    physicalTabStyles,
    /:where\(\[data-dn-presentation="physical-tab"\]\)\s*\{[\s\S]*?--dn-size-padding/,
  );
  assert.doesNotMatch(
    underlineTabStyles,
    /:where\(\[data-dn-presentation="underline-tabs"\]\)\s*\{[\s\S]*?--dn-size-padding/,
  );
});

test("physical tabs support depth-aware selected surfaces in both orientations", () => {
  assert.match(
    physicalTabStyles,
    /physical-tabs"\]:not\(\[data-dn-orientation="vertical"\]\)[\s\S]*?physical-tab"\]\[data-selected\]\[data-dn-depth="1"\][\s\S]*?border-block-end-color:\s*var\(--dn-color-depth-1\);/,
  );
  assert.match(
    physicalTabStyles,
    /physical-tabs"\]\[data-dn-orientation="vertical"\][\s\S]*?physical-tab"\]\[data-selected\]\[data-dn-depth="7"\][\s\S]*?border-inline-end-color:\s*var\(--dn-color-depth-7\);/,
  );
});

test("only selected no-gap physical tabs cover their strip edge", () => {
  assert.match(
    physicalTabStyles,
    /margin-block-end:\s*0;\s*border-block-end:\s*0;/,
  );
  assert.match(
    physicalTabStyles,
    /margin-block-end:\s*-1px;\s*border-block-end:\s*1px solid var\(--dn-color-border\);/,
  );
  assert.match(
    physicalTabStyles,
    /margin-inline-end:\s*0;\s*border-inline-end:\s*0;/,
  );
  assert.match(
    physicalTabStyles,
    /margin-inline-end:\s*-1px;\s*border-inline-end:\s*1px solid var\(--dn-color-border\);/,
  );
  assert.match(
    physicalTabStyles,
    /\[data-dn-presentation="physical-tabs"\][\s\S]*?:not\([\s\S]*?\[data-dn-gap\][\s\S]*?\)[\s\S]*?data-dn-depth="1"/,
  );
});

test("physical tab strips support controls nested in navigation list items", () => {
  assert.match(
    physicalTabStyles,
    /> li:first-child > \[data-dn-presentation="physical-tab"\]/,
  );
  assert.match(
    physicalTabStyles,
    /physical-tabs"\]:not\(\[data-dn-orientation="vertical"\]\):not\([\s\S]*?\[data-dn-gap\][\s\S]*?\)[\s\S]*?\[data-dn-presentation="physical-tab"\]\[data-selected\]\[data-dn-depth="1"\]/,
  );
  assert.match(
    physicalTabStyles,
    /physical-tabs"\]\[data-dn-orientation="vertical"\]:not\([\s\S]*?\[data-dn-gap\][\s\S]*?\)[\s\S]*?\[data-dn-presentation="physical-tab"\]\[data-selected\]\[data-dn-depth="7"\]/,
  );
});

test("underline tabs mark selected controls with an underline", () => {
  assert.match(
    underlineTabStyles,
    /\[data-dn-presentation="underline-tabs"\]\[data-selected\][\s\S]*?border-block-end-color:\s*var\(--dn-color-text\);/,
  );
});
