export function searchDocs(docsSearchIndex, query) {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  if (normalizedQuery.length === 0) {
    return docsSearchIndex;
  }

  const queryTerms = normalizedQuery.split(/\s+/);

  return docsSearchIndex
    .flatMap((entry) => {
      const normalizedTitle = entry.title.trim().toLocaleLowerCase();
      const searchableText = [
        entry.title,
        entry.description,
        entry.section ?? "",
        ...(entry.aliases ?? []),
      ]
        .join(" ")
        .trim()
        .toLocaleLowerCase();

      if (!queryTerms.every((term) => searchableText.includes(term))) {
        return [];
      }

      const score =
        (normalizedTitle === normalizedQuery ? 4 : 0) +
        (normalizedTitle.startsWith(normalizedQuery) ? 3 : 0) +
        (normalizedTitle.includes(normalizedQuery) ? 2 : 0) +
        queryTerms.filter((term) => normalizedTitle.includes(term)).length;

      return [{ entry, score }];
    })
    .sort(
      (firstResult, secondResult) =>
        secondResult.score - firstResult.score ||
        firstResult.entry.title.localeCompare(secondResult.entry.title),
    )
    .map(({ entry }) => entry);
}
