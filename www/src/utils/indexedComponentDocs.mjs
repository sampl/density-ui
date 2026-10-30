/**
 * Returns component docs in the component index order, omitting stale index URLs.
 * Both documentation navigation layouts use this ordered result.
 *
 * @template T
 * @param {Iterable<{ href: string, value: T }>} componentDocs
 * @param {Iterable<string>} componentDocsUrls
 * @returns {T[]}
 */
export function getIndexedComponentDocs(componentDocs, componentDocsUrls) {
  const componentDocsByHref = new Map(
    Array.from(componentDocs, ({ href, value }) => [href, value]),
  );

  return Array.from(componentDocsUrls, (componentDocsUrl) =>
    componentDocsByHref.get(componentDocsUrl),
  ).filter((componentDoc) => componentDoc !== undefined);
}

/**
 * Returns component docs in their visible alphabetical order.
 *
 * @template {{ data: { title: string } }} T
 * @param {Iterable<T>} componentDocs
 * @returns {T[]}
 */
export function sortComponentDocsByTitle(componentDocs) {
  return Array.from(componentDocs).toSorted((firstDoc, secondDoc) =>
    firstDoc.data.title.localeCompare(secondDoc.data.title),
  );
}
