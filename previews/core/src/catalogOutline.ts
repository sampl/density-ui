export interface CatalogOutlineEntry {
  id: string;
  title: string;
  children: { id: string; title: string }[];
}

// Read the mounted native headings so navigation cannot drift from the specimens.
export function readCatalogOutline(host: HTMLElement): CatalogOutlineEntry[] {
  return Array.from(
    host.querySelectorAll<HTMLElement>(".core-catalog-section"),
  ).flatMap((section) => {
    const title = section.querySelector(":scope > h1")?.textContent;
    if (!title) return [];
    return [
      {
        id: section.id,
        title,
        children: Array.from(
          section.querySelectorAll<HTMLHeadingElement>(":scope > h2[id]"),
        ).map((heading) => ({
          id: heading.id,
          title:
            heading.querySelector(":scope > .core-catalog-heading-title")
              ?.textContent ??
            heading.textContent ??
            "",
        })),
      },
    ];
  });
}
