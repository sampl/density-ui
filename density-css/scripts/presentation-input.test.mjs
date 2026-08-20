import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const inputStyles = await readFile(
  new URL("../src/presentation-input.css", import.meta.url),
  "utf8",
);

test("presentation-only inputs use the standard radius unless explicitly configured", () => {
  assert.match(
    inputStyles,
    /:where\(\[data-dn-presentation="input"\]:not\(\[data-dn-radius\]\)\)\s*\{\s*border-radius: var\(--dn-radius-sm\);/,
  );
});
