import type { CollectionEntry } from "astro:content";
import { expect, test } from "vitest";
import {
  getDocsBreadcrumbItems,
  getDocsNavigationGroups,
  getDocsPaginationLinks,
  getDocsNavigation,
  getMobileDocsNavigation,
} from "./docsNavigation";

function doc(
  id: string,
  title: string,
  order?: number,
): CollectionEntry<"docs"> {
  return { id, collection: "docs", data: { title, description: title, order } };
}

const introduction = doc("index", "Introduction", 1);
const contents = doc("introduction/whats-in-the-box", "What's in the box", 1);
const concepts = doc("introduction/key-concepts", "Key concepts", 2);
const installation = doc("introduction/installation", "Installation", 3);
const configuration = doc("introduction/configuration", "Configuration", 4);
const tools = doc("tools/index", "Tools", 2);
const components = doc("components/index", "All components", 4);
const advanced = doc("advanced/index", "Core CSS", 5);
const skills = doc("tools/agent-skills", "Skills");
const docs = [
  configuration,
  skills,
  advanced,
  concepts,
  tools,
  installation,
  introduction,
  components,
  contents,
];

test("category labels contain overview pages as ordinary children", () => {
  const groups = getDocsNavigationGroups(docs);

  expect(groups.map((group) => group.id)).toEqual([
    "introduction",
    "tools",
    "components",
    "advanced",
  ]);
  expect(groups.map((group) => group.label)).toEqual([
    "Welcome",
    "Tools",
    "Components",
    "Advanced",
  ]);
  expect(groups[0].children).toEqual([
    introduction,
    contents,
    concepts,
    installation,
    configuration,
  ]);
  expect(groups[1].children).toEqual([skills]);
  expect(groups[2].children).toEqual([components]);
  expect(groups[3].children).toEqual([advanced]);
  expect(getDocsNavigation(docs)).not.toContain(tools);
});

test("mobile navigation and breadcrumbs place the new pages under Welcome", () => {
  const navigation = getMobileDocsNavigation(docs, concepts);

  expect(navigation.slice(0, 5).map((item) => item.href)).toEqual([
    "/docs/",
    "/docs/introduction/whats-in-the-box/",
    "/docs/introduction/key-concepts/",
    "/docs/introduction/installation/",
    "/docs/introduction/configuration/",
  ]);
  expect(navigation.slice(0, 5).map((item) => item.section)).toEqual(
    Array(5).fill("Welcome"),
  );
  expect(
    navigation.filter((item) => item.isCurrent).map((item) => item.title),
  ).toEqual(["Key concepts"]);
  for (const entry of [contents, concepts]) {
    expect(getDocsBreadcrumbItems(entry)).toEqual([
      { label: "Welcome" },
      { label: entry.data.title },
    ]);
  }
});

test("pagination follows the overview pages into installation and from Tools into Components", () => {
  expect(getDocsPaginationLinks(docs, concepts)).toEqual({
    previous: {
      href: "/docs/introduction/whats-in-the-box/",
      title: "What's in the box",
      description: "What's in the box",
    },
    next: {
      href: "/docs/introduction/installation/",
      title: "Installation",
      description: "Installation",
    },
  });
  expect(getDocsPaginationLinks(docs, skills).next?.href).toBe(
    "/docs/components/",
  );
});

test("category breadcrumbs never link to removed index pages", () => {
  for (const [entry, label] of [
    [skills, "Tools"],
    [components, "Components"],
    [advanced, "Advanced"],
  ] as const) {
    expect(getDocsBreadcrumbItems(entry)).toEqual([
      { label },
      { label: entry.data.title },
    ]);
  }
});
