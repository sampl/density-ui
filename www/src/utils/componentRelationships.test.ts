import { expect, test } from "vitest";
import type { ComponentApiComponent } from "density-ui/react/component-api";
import { componentIndex } from "../data/componentIndex";
import { getRelatedComponentDocs } from "./componentRelationships";

const metadata: ComponentApiComponent[] = [
  {
    name: "Button",
    props: [],
    relatedComponents: [
      { component: "Toggle", description: "Choose for an on/off action." },
      { component: "Select", description: "Choose for a list of options." },
    ],
  },
  {
    name: "Toggle",
    props: [],
    relatedComponents: [
      { component: "Button", description: "Choose for a momentary action." },
    ],
  },
];

test("resolves documented targets in authored order with directional copy", () => {
  expect(getRelatedComponentDocs("/docs/components/button/", metadata)).toEqual(
    [
      {
        name: "Toggle",
        href: "/docs/components/toggle/",
        description: "Choose for an on/off action.",
      },
      {
        name: "Select",
        href: "/docs/components/select/",
        description: "Choose for a list of options.",
      },
    ],
  );
  expect(
    getRelatedComponentDocs("/docs/components/toggle/", metadata)[0]
      .description,
  ).toBe("Choose for a momentary action.");
});

test("resolves the same page with or without a trailing slash", () => {
  expect(getRelatedComponentDocs("/docs/components/button", metadata)).toEqual(
    getRelatedComponentDocs("/docs/components/button/", metadata),
  );
});

test("returns no relationships for missing metadata, unrelated pages, or empty lists", () => {
  expect(getRelatedComponentDocs("/docs/components/select/", metadata)).toEqual(
    [],
  );
  expect(getRelatedComponentDocs("/docs/", metadata)).toEqual([]);
  expect(
    getRelatedComponentDocs("/docs/components/button/", [
      { name: "Button", props: [], relatedComponents: [] },
    ]),
  ).toEqual([]);
});

test("never links planned, missing, or undocumented targets", () => {
  const entries = componentIndex.map((entry) =>
    entry.name === "Select" ? { ...entry, densityDocsUrl: null } : entry,
  );
  expect(
    getRelatedComponentDocs(
      "/docs/components/button/",
      [
        {
          name: "Button",
          props: [],
          relatedComponents: [
            { component: "Card", description: "Planned component." },
            { component: "Unknown", description: "Missing component." },
            { component: "Select", description: "Missing documentation." },
            { component: "Toggle", description: "Documented component." },
          ],
        },
      ],
      entries,
    ),
  ).toEqual([
    {
      name: "Toggle",
      href: "/docs/components/toggle/",
      description: "Documented component.",
    },
  ]);
});
