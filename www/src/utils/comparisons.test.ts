import { expect, test } from "vitest";
import { z } from "astro/zod";
import { comparisonPaths, comparisonSchema } from "./comparisons";

const schema = comparisonSchema(z.string());
const entry = {
  title: "Density vs. Mantine",
  description: "Compare React component libraries.",
  competitor: { name: "Mantine", url: "https://mantine.dev/" },
  densityImage: "density.png",
  densityImageAlt: "Density dashboard",
  competitorImage: "mantine.webp",
  competitorImageAlt: "Mantine component examples",
  rows: [{ label: "Focus", density: "Dense apps", competitor: "General apps" }],
};

test("marketing comparisons support independent metadata and default to published", () => {
  expect(schema.parse(entry)).toMatchObject({ ...entry, draft: false });
});

test("comparison cells support linked copy alongside plain text", () => {
  const rows = [
    entry.rows[0],
    {
      label: "Examples",
      density: { text: "Density examples", href: "/examples/" },
      competitor: {
        text: "Mantine documentation",
        href: "https://mantine.dev/",
      },
    },
  ];

  expect(schema.parse({ ...entry, rows }).rows).toEqual(rows);
});

test("linked comparison cells require meaningful copy and a safe destination", () => {
  for (const density of [
    { text: " ", href: "/pricing/" },
    { text: "Pricing", href: "javascript:alert(1)" },
    { text: "Pricing", href: "//example.com/" },
    { text: "Pricing", href: "" },
  ]) {
    expect(
      schema.safeParse({
        ...entry,
        rows: [{ label: "License and pricing", density, competitor: "Free" }],
      }).success,
    ).toBe(false);
  }
});

test("comparison entries require meaningful table content and accessible screenshots", () => {
  expect(schema.safeParse({ ...entry, rows: [] }).success).toBe(false);
  expect(schema.safeParse({ ...entry, densityImageAlt: " " }).success).toBe(
    false,
  );
  expect(
    schema.safeParse({
      ...entry,
      rows: [{ label: "Focus", density: "Dense apps" }],
    }).success,
  ).toBe(false);
  expect(
    schema.safeParse({
      ...entry,
      competitor: { name: "Mantine", url: "javascript:alert(1)" },
    }).success,
  ).toBe(false);
});

test("only published comparisons generate routes and each keeps its authored body entry", () => {
  const published = {
    id: "mantine",
    data: { draft: false },
    body: "Optional copy",
  };
  const draft = { id: "mui-x", data: { draft: true } };
  expect(comparisonPaths([published, draft])).toEqual([
    { params: { slug: "mantine" }, props: { entry: published } },
  ]);
  expect(comparisonPaths([])).toEqual([]);
});
