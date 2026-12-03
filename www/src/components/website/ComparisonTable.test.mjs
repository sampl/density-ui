import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const table = () =>
  readFileSync(new URL("./ComparisonTable.astro", import.meta.url), "utf8");

test("comparison tables expose a caption and semantic column and row headers", () => {
  expect(table()).toContain("<caption>{caption}</caption>");
  expect(table()).toContain('scope="col"');
  expect(table()).toContain('<th scope="row">{row.label}</th>');
  expect(table()).toContain('typeof value === "string" ? value');
});

test("linked comparison cells use native anchors with authored text and destinations", () => {
  expect(table()).toContain("<a href={value.href}>{value.text}</a>");
  expect(table()).not.toContain("set:html");
});

test("the selected product is highlighted in its header and every body cell", () => {
  expect(
    table().match(/data-highlighted=\{column.id === highlightedColumn\}/g),
  ).toHaveLength(2);
  expect(table()).toMatch(
    /\[data-highlighted="true"\]\s*\{[^}]*background: var\(--surface\);/,
  );
});

test("narrow comparison tables wrap text instead of widening the page", () => {
  expect(table()).toContain("table-layout: fixed;");
  expect(table()).toContain("overflow-wrap: anywhere;");
  expect(table()).not.toMatch(/min-width:\s*\d{3,}px/);
});
