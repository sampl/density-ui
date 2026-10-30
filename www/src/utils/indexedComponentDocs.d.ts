export function getIndexedComponentDocs<T>(
  componentDocs: Iterable<{ href: string; value: T }>,
  componentDocsUrls: Iterable<string>,
): T[];
