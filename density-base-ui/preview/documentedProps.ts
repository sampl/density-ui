import { componentApiMetadata } from "../src/componentApi";
import { builtComponents } from "./componentIndex";

type DocumentedProp = {
  name: string;
  values: Array<boolean | string>;
};

function componentId(componentName: string): string {
  return componentName
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

export const documentedPropsByComponent = Object.fromEntries(
  componentApiMetadata.components
    .filter((component) =>
      builtComponents.some(
        (builtComponent) => builtComponent.id === componentId(component.name),
      ),
    )
    .map((component) => [
      componentId(component.name),
      component.props
        .filter((prop) => prop.source === "declared")
        .map((prop): DocumentedProp => ({
          name: prop.name,
          values: getFinitePropValues(prop.values, prop.type),
        })),
    ]),
);

function getFinitePropValues(
  values: string[] | undefined,
  type: string,
): Array<boolean | string> {
  if (type === "boolean") return [true, false];
  if (values?.length) return [...new Set(values)];

  const literalValues = [...type.matchAll(/(?:"([^"]+)"|'([^']+)')/g)]
    .map(
      ([, doubleQuotedValue, singleQuotedValue]) =>
        doubleQuotedValue ?? singleQuotedValue,
    )
    .filter((value): value is string => value !== undefined);

  return literalValues.length > 0 ? literalValues : [];
}
