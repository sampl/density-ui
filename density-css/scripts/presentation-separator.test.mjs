import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const separatorStyles = readFileSync(
  new URL("../src/presentation-separator.css", import.meta.url),
  "utf8",
);

test("separator presentation resets native rules with attribute specificity", () => {
  assert.match(
    separatorStyles,
    /\[data-dn-presentation="separator"\]\s*\{[\s\S]*?border:\s*0;[\s\S]*?background:\s*var\(--dn-color-border\);/,
  );
});
