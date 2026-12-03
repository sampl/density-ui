import { getPublicExampleById, publicExamples } from "density-examples";

export type { Example, ExampleId } from "density-examples";

export const examples = [...publicExamples].sort(
  (firstExample, secondExample) =>
    firstExample.title.localeCompare(secondExample.title),
);

export function getExampleById(id: string) {
  return getPublicExampleById(id);
}

export function getExampleNeighbors(id: string) {
  const index = examples.findIndex((example) => example.id === id);
  return index < 0
    ? { previous: undefined, next: undefined }
    : { previous: examples[index - 1], next: examples[index + 1] };
}
