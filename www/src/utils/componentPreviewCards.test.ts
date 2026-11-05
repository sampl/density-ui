import { expect, test } from "vitest";
import { getComponentPreviewCards } from "./componentPreviewCards";

const cards = [
  { name: "Toggle", description: "Persistent selection.", preview: "toggle" },
  { name: "Button", description: "Triggers an action.", preview: "button" },
  { name: "Select", description: "Selects an option.", preview: "select" },
];

test("the full catalog keeps alphabetical cards and documentation summaries", () => {
  expect(getComponentPreviewCards(cards)).toEqual([
    cards[1],
    cards[2],
    cards[0],
  ]);
  expect(cards[0].name).toBe("Toggle");
});

test("related previews retain authored order and comparison copy with the same preview", () => {
  expect(
    getComponentPreviewCards(cards, [
      {
        name: "Select",
        href: "/docs/components/select/",
        description: "Lists choices.",
      },
      {
        name: "Button",
        href: "/docs/components/button/",
        description: "No on/off state.",
      },
    ]),
  ).toEqual([
    { ...cards[2], description: "Lists choices." },
    { ...cards[1], description: "No on/off state." },
  ]);
  expect(cards[1].description).toBe("Triggers an action.");
});

test("an empty related list never falls back to the full catalog", () => {
  expect(getComponentPreviewCards(cards, [])).toEqual([]);
});
