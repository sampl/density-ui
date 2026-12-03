import type { CollectionEntry } from "astro:content";
import { getBuiltComponentDocsUrls } from "@/data/componentIndex";
import {
  getIndexedComponentDocs,
  sortComponentDocsByTitle,
} from "@/utils/indexedComponentDocs.mjs";

export type DocsNavigationItem = {
  href: string;
  isCurrent: boolean;
  isComingSoon: boolean;
  badge?: string;
  section?: string;
  title: string;
};

export type DocsNavigationGroup = {
  id: "introduction" | "tools" | "components" | "advanced";
  children: CollectionEntry<"docs">[];
  label: string;
};

export function docsSlug(doc: CollectionEntry<"docs">) {
  return doc.id === "index" ? "" : doc.id.replace(/(^|\/)index$/, "");
}

export function docsHref(doc: CollectionEntry<"docs">) {
  const slug = docsSlug(doc);
  return slug.length > 0 ? `/docs/${slug}/` : "/docs/";
}

export function getDocsSection(doc: CollectionEntry<"docs">) {
  if (doc.id === "index" || doc.id.startsWith("introduction/")) {
    return "Welcome";
  }

  if (doc.id.startsWith("advanced")) {
    return "Advanced";
  }

  if (doc.id.startsWith("components")) {
    return "Components";
  }

  if (doc.id.startsWith("tools")) {
    return "Tools";
  }

  return undefined;
}

export function getDocsNavigationGroups(docs: CollectionEntry<"docs">[]) {
  const orderedDocs = [...docs].sort((firstDoc, secondDoc) => {
    return (
      (firstDoc.data.order ?? Number.POSITIVE_INFINITY) -
        (secondDoc.data.order ?? Number.POSITIVE_INFINITY) ||
      firstDoc.data.title.localeCompare(secondDoc.data.title)
    );
  });
  const introductionDoc = orderedDocs.find((doc) => doc.id === "index");
  const introductionDocs = orderedDocs.filter((doc) =>
    doc.id.startsWith("introduction/"),
  );
  const advancedDoc = orderedDocs.find(
    (doc) => doc.id === "advanced" || doc.id === "advanced/index",
  );
  const componentsDoc = orderedDocs.find(
    (doc) => doc.id === "components" || doc.id === "components/index",
  );
  const componentDocs = sortComponentDocsByTitle(
    getIndexedComponentDocs(
      orderedDocs
        .filter(
          (doc) =>
            doc.id.startsWith("components/") && doc.id !== "components/index",
        )
        .map((doc) => ({ href: docsHref(doc), value: doc })),
      getBuiltComponentDocsUrls(),
    ),
  );
  const toolDocs = orderedDocs
    .filter((doc) => doc.id.startsWith("tools/") && doc.id !== "tools/index")
    .sort((firstDoc, secondDoc) =>
      firstDoc.data.title.localeCompare(secondDoc.data.title),
    );

  return [
    {
      id: "introduction",
      label: "Welcome",
      children: [
        ...(introductionDoc ? [introductionDoc] : []),
        ...introductionDocs,
      ],
    },
    {
      id: "tools",
      label: "Tools",
      children: toolDocs,
    },
    {
      id: "components",
      label: "Components",
      children: [...(componentsDoc ? [componentsDoc] : []), ...componentDocs],
    },
    {
      id: "advanced",
      label: "Advanced",
      children: advancedDoc ? [advancedDoc] : [],
    },
  ] satisfies DocsNavigationGroup[];
}

export function getDocsNavigation(docs: CollectionEntry<"docs">[]) {
  return getDocsNavigationGroups(docs).flatMap((group) => group.children);
}

export function getMobileDocsNavigation(
  docs: CollectionEntry<"docs">[],
  currentDoc: CollectionEntry<"docs">,
): DocsNavigationItem[] {
  const currentSlug = docsSlug(currentDoc);

  return getDocsNavigation(docs).map((doc) => {
    const slug = docsSlug(doc);

    return {
      title: doc.data.title,
      href: docsHref(doc),
      section: getDocsSection(doc),
      isCurrent: slug === currentSlug,
      isComingSoon: doc.data.comingSoon ?? false,
      badge: doc.data.beta ? "Beta" : undefined,
    };
  });
}

export function getDocsPaginationLinks(
  docs: CollectionEntry<"docs">[],
  currentDoc: CollectionEntry<"docs">,
) {
  const docsNavigation = getDocsNavigation(docs);
  const currentNavigationIndex = docsNavigation.findIndex(
    (doc) => doc.id === currentDoc.id,
  );
  const previousDoc =
    currentNavigationIndex > 0
      ? docsNavigation[currentNavigationIndex - 1]
      : undefined;
  const nextDoc =
    currentNavigationIndex >= 0 &&
    currentNavigationIndex < docsNavigation.length - 1
      ? docsNavigation[currentNavigationIndex + 1]
      : undefined;

  return {
    previous: previousDoc
      ? {
          description: previousDoc.data.description,
          href: docsHref(previousDoc),
          title: previousDoc.data.title,
        }
      : undefined,
    next: nextDoc
      ? {
          description: nextDoc.data.description,
          href: docsHref(nextDoc),
          title: nextDoc.data.title,
        }
      : undefined,
  };
}

export function getDocsBreadcrumbItems(doc: CollectionEntry<"docs">) {
  const section = getDocsSection(doc);
  return section ? [{ label: section }, { label: doc.data.title }] : [];
}
