import { getPublicExampleById, publicExamples } from "density-examples";

export type { Example, ExampleId } from "density-examples";

export const examples = [...publicExamples].sort(
  (firstExample, secondExample) =>
    firstExample.title.localeCompare(secondExample.title),
);

export function getExampleById(id: string) {
  return getPublicExampleById(id);
}
