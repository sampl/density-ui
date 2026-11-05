import type { CollectionEntry } from "astro:content";
import { expect, test } from "vitest";
import {
  getDocsBreadcrumbItems,
  getDocsNavigationGroups,
  getDocsPaginationLinks,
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
const components = doc("components/index", "Components", 4);
const advanced = doc("advanced/index", "Advanced", 5);
const docs = [
  configuration,
  advanced,
  concepts,
  tools,
  installation,
  introduction,
  components,
  contents,
];

test("Introduction contains the overview pages before setup, without a Foundations group", () => {
  const groups = getDocsNavigationGroups(docs);

  expect(groups.map((group) => group.id)).toEqual([
    "introduction",
    "tools",
    "components",
    "advanced",
  ]);
  expect(groups[0].topLevel).toEqual(introduction);
  expect(groups[0].children).toEqual([
    contents,
    concepts,
    installation,
    configuration,
  ]);
});

test("mobile navigation and breadcrumbs place the new pages under Introduction", () => {
  const navigation = getMobileDocsNavigation(docs, concepts);

  expect(navigation.slice(0, 5).map((item) => item.href)).toEqual([
    "/docs/",
    "/docs/introduction/whats-in-the-box/",
    "/docs/introduction/key-concepts/",
    "/docs/introduction/installation/",
    "/docs/introduction/configuration/",
  ]);
  expect(navigation.slice(0, 5).map((item) => item.section)).toEqual(
    Array(5).fill("Introduction"),
  );
  expect(
    navigation.filter((item) => item.isCurrent).map((item) => item.title),
  ).toEqual(["Key concepts"]);
  for (const entry of [contents, concepts]) {
    expect(getDocsBreadcrumbItems(entry)).toEqual([
      { href: "/docs/", label: "Introduction" },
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
  expect(getDocsPaginationLinks(docs, tools).next?.href).toBe(
    "/docs/components/",
  );
});
