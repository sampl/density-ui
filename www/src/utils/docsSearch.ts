import type { CollectionEntry } from "astro:content";
import {
  docsHref,
  getDocsNavigation,
  getDocsSection,
} from "@/utils/docsNavigation";
import { componentIndex } from "@/data/componentIndex";
import { searchDocs as searchDocsMatcher } from "@/utils/docsSearchMatcher.mjs";

export type DocsSearchEntry = {
  aliases?: string[];
  description: string;
  href: string;
  section?: string;
  title: string;
};

export function createDocsSearchIndex(
  docs: CollectionEntry<"docs">[],
): DocsSearchEntry[] {
  return getDocsNavigation(docs).map((doc) => ({
    aliases: componentIndex.find(
      (component) => component.densityDocsUrl === docsHref(doc),
    )?.aliases,
    title: doc.data.title,
    description: doc.data.description,
    href: docsHref(doc),
    section: getDocsSection(doc),
  }));
}

export function searchDocs(
  docsSearchIndex: DocsSearchEntry[],
  query: string,
): DocsSearchEntry[] {
  return searchDocsMatcher(docsSearchIndex, query);
}
