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

test("physical tab strips fill their available width", () => {
  assert.match(
    physicalTabStyles,
    /display:\s*inline-flex;\s*align-items:\s*end;\s*width:\s*100%;/,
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
    /physical-tab"\]\[data-selected\]\[data-dn-depth="1"\][\s\S]*?border-block-end-color:\s*var\(--dn-color-depth-1\);/,
  );
  assert.match(
    physicalTabStyles,
    /physical-tabs"\]\[data-dn-orientation="vertical"\][\s\S]*?physical-tab"\]\[data-selected\]\[data-dn-depth="7"\][\s\S]*?border-inline-end-color:\s*var\(--dn-color-depth-7\);/,
  );
});

test("physical tabs retain full borders while no-gap tabs overlap shared edges", () => {
  assert.match(
    physicalTabStyles,
    /background:\s*var\(--dn-color-depth-1\);\s*border:\s*1px solid var\(--dn-color-border\);/,
  );
  assert.match(
    physicalTabStyles,
    /box-shadow:\s*inset 0 -1px 0 var\(--dn-color-border\);\s*margin-block-end:\s*-1px;/,
  );
  assert.match(
    physicalTabStyles,
    /margin-inline-end:\s*-1px;/,
  );
  assert.match(
    physicalTabStyles,
    /box-shadow:\s*inset -1px 0 0 var\(--dn-color-border\);\s*margin-block-end:\s*0;\s*margin-inline-end:\s*-1px;/,
  );
  assert.match(
    physicalTabStyles,
    /physical-tabs"\]:not\(\[data-dn-orientation="vertical"\]\):not\([\s\S]*?\[data-dn-gap\][\s\S]*?\)[\s\S]*?margin-inline-end:\s*-1px;/,
  );
  assert.match(
    physicalTabStyles,
    /physical-tabs"\]\[data-dn-orientation="vertical"\]:not\([\s\S]*?\[data-dn-gap\][\s\S]*?\)[\s\S]*?margin-block-end:\s*-1px;/,
  );
});

test("physical tab strips support controls nested in navigation list items", () => {
  assert.match(
    physicalTabStyles,
    /physical-tabs"\]:not\(\[data-dn-orientation="vertical"\]\):not\([\s\S]*?\[data-dn-gap\][\s\S]*?\)[\s\S]*?\[data-dn-presentation="physical-tab"\]/,
  );
  assert.match(
    physicalTabStyles,
    /\[data-dn-presentation="physical-tab"\]\[data-selected\]\[data-dn-depth="1"\]/,
  );
  assert.match(
    physicalTabStyles,
    /physical-tabs"\]\[data-dn-orientation="vertical"\][\s\S]*?\[data-dn-presentation="physical-tab"\]\[data-selected\]\[data-dn-depth="7"\]/,
  );
});

test("underline tabs mark selected controls with an underline", () => {
  assert.match(
    underlineTabStyles,
    /border-block-end:\s*1px solid transparent;/,
  );
  assert.match(
    underlineTabStyles,
    /\[data-dn-presentation="underline-tabs"\]\[data-selected\][\s\S]*?border-block-end-color:\s*var\(--dn-color-text\);/,
  );
});

test("underline tabs use the button hover background", () => {
  assert.match(
    underlineTabStyles,
    /\[data-dn-presentation="underline-tabs"\]\):hover[\s\S]*?background:\s*var\(\s*--dn-button-hover-background,\s*var\(--dn-color-button-secondary-hover-background\)/,
  );
});
