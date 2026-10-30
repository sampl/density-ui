import { getPublicExampleById, publicExamples } from "examples";

export type { Example, ExampleId } from "examples";

export const examples = [...publicExamples].sort(
  (firstExample, secondExample) =>
    firstExample.title.localeCompare(secondExample.title),
);

export function getExampleById(id: string) {
  return getPublicExampleById(id);
}
