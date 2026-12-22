import assert from "node:assert/strict";
import { test } from "vitest";
import { Linter } from "eslint";
import densityTokens from "../../../src/core/tooling/eslint-density-tokens.mjs";

function lintStyle(property, value) {
  return new Linter().verify(
    `const style = { ${property}: ${JSON.stringify(value)} };`,
    [
      {
        plugins: { density: densityTokens },
        rules: { "density/no-rogue-inline-style-tokens": "error" },
      },
    ],
  );
}

test.each(["red", "yellow", "green", "blue", "purple"])(
  "allows the %s hue token without treating its name as a literal",
  (hue) => {
    assert.deepEqual(lintStyle("color", `var(--dn-color-${hue})`), []);
  },
);

test("checks literal fallbacks while allowing nested token fallbacks", () => {
  assert.equal(lintStyle("color", "var(--dn-color-red, red)").length, 1);
  assert.deepEqual(
    lintStyle("color", "var(--dn-color-red, var(--dn-color-blue))"),
    [],
  );
});

test.each([
  ["boxShadow", "0 0 2px red"],
  ["textShadow", "0 0 2px red"],
  ["outlineColor", "red"],
  ["caretColor", "red"],
  ["borderTopColor", "red"],
])("reports literal colors in %s", (property, value) => {
  const messages = lintStyle(property, value);
  assert.equal(messages.length, 1);
  assert.match(messages[0].message, /Unexpected literal color/);
  assert.deepEqual(lintStyle(property, "var(--dn-color-red)"), []);
});

test("leaves non-color properties alone", () => {
  assert.deepEqual(lintStyle("animationName", "red"), []);
});
