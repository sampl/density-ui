import assert from "node:assert/strict";
import { test } from "vitest";
import { readFile } from "node:fs/promises";

const interactionStates = [
  {
    name: "hover",
    selector:
      ":where( [data-dn-clickable]:not([data-dn-typable]):not(:disabled):not([data-disabled]) ):hover",
  },
  {
    name: "focus",
    selector:
      ":where( [data-dn-clickable]:not([data-dn-typable]):not(:disabled):not([data-disabled]) ):focus-visible",
  },
  {
    name: "active",
    selector:
      ":where( [data-dn-clickable]:not([data-dn-typable]):not(:disabled):not([data-disabled]) ):active, :where([data-dn-clickable]:not([data-dn-typable])[data-pressed])",
  },
  {
    name: "selected",
    selector:
      ":where([data-dn-clickable]:not([data-dn-typable])[data-selected])",
  },
  {
    name: "selected-active",
    selector:
      ":where( [data-dn-clickable]:not([data-dn-typable])[data-selected]:not(:disabled):not([data-disabled]) ):active, :where( [data-dn-clickable]:not([data-dn-typable])[data-selected][data-pressed] )",
  },
  {
    name: "disabled",
    selector:
      ":where( [data-dn-clickable]:not([data-dn-typable]):disabled, [data-dn-clickable]:not([data-dn-typable])[data-disabled] )",
  },
];
const colorChannels = ["background", "border", "foreground"];

function normalizeWhitespace(value) {
  return value
    .replace(/\s+/g, " ")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")");
}

function findRuleDeclarations(styles, selector) {
  selector = normalizeWhitespace(selector);
  let selectorStart = styles.indexOf(selector);

  while (selectorStart !== -1) {
    const declarationsStart = styles.indexOf("{", selectorStart);
    let braceDepth = 0;

    for (let index = declarationsStart; index < styles.length; index += 1) {
      if (styles[index] === "{") braceDepth += 1;
      if (styles[index] === "}") braceDepth -= 1;
      if (braceDepth === 0) {
        const declarations = styles.slice(declarationsStart + 1, index);

        if (declarations.includes("--dn-clickable-background:"))
          return declarations;

        selectorStart = styles.indexOf(selector, index + 1);
        break;
      }
    }
  }

  assert.fail(`expected ${selector} rule with clickable color declarations`);
}

test("clickable interaction states fall back to secondary colors", async () => {
  const clickableStyles = normalizeWhitespace(
    await readFile(
      new URL("../../../src/core/styles/clickable.css", import.meta.url),
      "utf8",
    ),
  );

  for (const { name, selector } of interactionStates) {
    const ruleDeclarations = findRuleDeclarations(clickableStyles, selector);

    for (const colorChannel of colorChannels) {
      const clickableToken = `--dn-clickable-${name}-${colorChannel}`;
      const secondaryToken = `--dn-color-clickable-secondary-${name}-${colorChannel}`;

      assert.match(
        ruleDeclarations,
        new RegExp(
          `--dn-clickable-${colorChannel}:\\s*var\\(\\s*${clickableToken}\\s*,\\s*var\\(\\s*${secondaryToken}\\s*\\)\\s*\\)\\s*;`,
        ),
      );
    }
  }
});
