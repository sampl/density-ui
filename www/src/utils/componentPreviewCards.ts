import { sortComponentIndexEntriesByName } from "../data/componentIndex";
import type { RelatedComponentDocs } from "./componentRelationships";

export function getComponentPreviewCards<
  T extends { name: string; description: string },
>(
  cards: readonly T[],
  relatedComponents?: readonly RelatedComponentDocs[],
): T[] {
  if (!relatedComponents) return sortComponentIndexEntriesByName(cards);

  const cardsByName = new Map(cards.map((card) => [card.name, card]));
  return relatedComponents.flatMap((component) => {
    const card = cardsByName.get(component.name);
    return card ? [{ ...card, description: component.description }] : [];
  });
}
