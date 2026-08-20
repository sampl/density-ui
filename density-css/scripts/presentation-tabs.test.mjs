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

test("physical tabs support depth-aware selected surfaces", () => {
  assert.match(
    physicalTabStyles,
    /\[data-dn-presentation="physical-tab"\]\[data-selected\]\[data-dn-depth="1"\][\s\S]*?border-block-end-color:\s*var\(--dn-color-depth-1\);/,
  );
  assert.match(
    physicalTabStyles,
    /\[data-dn-presentation="physical-tab"\]\[data-selected\]\[data-dn-depth="7"\][\s\S]*?border-block-end-color:\s*var\(--dn-color-depth-7\);/,
  );
});

test("underline tabs mark selected controls with an underline", () => {
  assert.match(
    underlineTabStyles,
    /\[data-dn-presentation="underline-tabs"\]\[data-selected\][\s\S]*?border-block-end-color:\s*var\(--dn-color-text\);/,
  );
});
