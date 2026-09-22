import assert from "node:assert/strict";
import { test } from "vitest";
import { searchDocs } from "./docsSearchMatcher.mjs";

const docsSearchIndex = [
  {
    aliases: ["text input", "text field", "textarea"],
    description: "A single-line form field.",
    href: "/docs/components/input/",
    section: "Components",
    title: "Input",
  },
  {
    aliases: ["toggle"],
    description: "A binary control.",
    href: "/docs/components/switch/",
    section: "Components",
    title: "Switch",
  },
  {
    aliases: ["switch"],
    description: "A pressed-state control.",
    href: "/docs/components/toggle/",
    section: "Components",
    title: "Toggle",
  },
];

test("searches component aliases without changing title ranking", () => {
  assert.deepEqual(
    searchDocs(docsSearchIndex, "text field").map((entry) => entry.title),
    ["Input"],
  );
  assert.deepEqual(
    searchDocs(docsSearchIndex, "toggle").map((entry) => entry.title),
    ["Toggle", "Switch"],
  );
});
