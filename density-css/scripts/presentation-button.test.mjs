import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const buttonStyles = await readFile(
  new URL("../src/presentation-button.css", import.meta.url),
  "utf8",
);

test("presentation-only buttons use the standard radius unless explicitly configured", () => {
  assert.match(
    buttonStyles,
    /:where\(\[data-dn-presentation="button"\]:not\(\[data-dn-radius\]\)\)\s*\{\s*border-radius: var\(--dn-radius-sm\);/,
  );
});
