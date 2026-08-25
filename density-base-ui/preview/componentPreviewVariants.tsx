import * as React from "react";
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

/** Declared props with finite values that the gallery can safely render. */
export const finitePreviewPropsByComponent = Object.fromEntries(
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

export type ComponentPreviewVariant = {
  label: string;
  props: Record<string, unknown>;
};
export type ComponentPreviewVariantRow = {
  label: string;
  values: ComponentPreviewVariant[];
};

/**
 * Combines finite generated prop values with the gallery's intentional visual
 * and interaction scenarios. This is presentation policy, not public API.
 */
export function getComponentPreviewVariantRows(
  id: string,
): ComponentPreviewVariantRow[] {
  const rows: ComponentPreviewVariantRow[] = [
    { label: "Default", values: [{ label: "Default", props: {} }] },
  ];
  if (["button", "checkbox", "switch", "toggle"].includes(id))
    rows.push({
      label: "States",
      values: [
        ...(id === "button"
          ? []
          : [
              {
                label: "Selected",
                props: id === "toggle" ? { pressed: true } : { checked: true },
              },
            ]),
        { label: "Disabled", props: { disabled: true } },
      ],
    });
  if (
    [
      "area-chart",
      "bar-chart",
      "histogram",
      "line-chart",
      "pie-chart",
      "scatter-plot",
    ].includes(id)
  )
    rows.push({
      label: "Chart presentation",
      values: [{ label: "Compact", props: { size: "sm", spark: true } }],
    });
  if (
    [
      "alert-dialog",
      "context-menu",
      "dialog",
      "drawer",
      "popover",
      "preview-card",
      "tooltip",
    ].includes(id)
  )
    rows.push({
      label: "Trigger",
      values: [
        {
          label: "Disabled trigger",
          props: {
            trigger: (
              <button disabled type="button">
                Open
              </button>
            ),
          },
        },
      ],
    });
  rows.push(
    ...(finitePreviewPropsByComponent[id] ?? [])
      .filter((prop) => prop.values.length > 0)
      .filter(
        (prop) =>
          !rows.some((row) => row.label.toLocaleLowerCase() === prop.name),
      )
      .map((prop) => ({
        label: prop.name,
        values: prop.values.map((value) => ({
          label: String(value),
          props: { [prop.name]: value },
        })),
      })),
  );
  return rows;
}
