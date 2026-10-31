import * as React from "react";
import type { SelectGroup } from "density-ui/react";
import { componentApiMetadata } from "density-ui/react/component-api";
import { builtComponents } from "./componentIndex";

type DocumentedProp = {
  name: string;
  values: Array<boolean | string>;
};

const buttonColors = ["destructive", "warning", "success"] as const;
const buttonEmphases = [
  "primary",
  "secondary",
  "outline",
  "ghost-primary",
  "ghost-secondary",
  "ghost-tertiary",
] as const;

function componentId(componentName: string): string {
  return componentName
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

/** Public props with finite values that the gallery can safely render. */
export const finitePreviewPropsByComponent = Object.fromEntries(
  componentApiMetadata.components
    .filter((component) =>
      builtComponents.some(
        (builtComponent) => builtComponent.id === componentId(component.name),
      ),
    )
    .map((component) => [
      componentId(component.name),
      component.props.map((prop): DocumentedProp => ({
        name: prop.name,
        values: getFinitePropValues(prop.values),
      })),
    ]),
);

function getFinitePropValues(
  values: string[] | undefined,
): Array<boolean | string> {
  if (values?.length)
    return [
      ...new Set(
        values.map((value) =>
          value === "true" ? true : value === "false" ? false : value,
        ),
      ),
    ];
  return [];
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
  if (id === "button")
    rows.push({
      label: "color",
      values: buttonColors.flatMap((color) =>
        buttonEmphases.map((emphasis) => ({
          label: `${color} ${emphasis}`,
          props: { color, emphasis },
        })),
      ),
    });
  if (id === "button")
    rows.push({
      label: "element",
      values: [
        { label: "button", props: { children: "Button", type: "button" } },
        { label: "submit", props: { children: "Submit", type: "submit" } },
        {
          label: "anchor",
          props: {
            children: "Anchor",
            nativeButton: false,
            render: <a href="#button">Anchor</a>,
          },
        },
        {
          label: "span",
          props: {
            children: "Span",
            nativeButton: false,
            render: <span>Span</span>,
          },
        },
        {
          label: "div",
          props: {
            children: "Div",
            nativeButton: false,
            render: <div>Div</div>,
          },
        },
      ],
    });
  if (id === "select")
    rows.push({
      label: "Grouped items",
      values: [
        {
          label: "Grouped",
          props: {
            items: [
              {
                label: "Fruits",
                items: [
                  { value: "apple", label: "Apple" },
                  { value: "pear", label: "Pear" },
                ],
              },
              {
                label: "Vegetables",
                items: [
                  { value: "carrot", label: "Carrot" },
                  { value: "broccoli", label: "Broccoli" },
                ],
              },
            ] satisfies SelectGroup[],
            value: "apple",
          },
        },
      ],
    });
  if (id === "spinner")
    rows.push({
      label: "orientation",
      values: [
        {
          label: "horizontal",
          props: { label: "Loading results", orientation: "horizontal" },
        },
        {
          label: "vertical",
          props: { label: "Loading results", orientation: "vertical" },
        },
      ],
    });
  rows.push(
    ...(finitePreviewPropsByComponent[id] ?? [])
      .filter((prop) => prop.values.length > 0)
      .filter((prop) => !(id === "button" && prop.name === "color"))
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
