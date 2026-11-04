import * as React from "react";
import { Input, Label, Switch, type SelectGroup } from "density-ui/react";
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

const leadingIcon = (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
  >
    <circle cx="8" cy="8" r="5" />
    <path d="M8 5v6M5 8h6" />
  </svg>
);

const folderIcon = (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
  >
    <path d="M2 4h4l2 2h6v6H2z" strokeLinejoin="round" />
  </svg>
);

const activityIcon = (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
  >
    <path
      d="M2 8h3l2-4 2 8 2-4h3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const fileIcon = (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
  >
    <path d="M4 2h5l3 3v9H4zM9 2v3h3" strokeLinejoin="round" />
  </svg>
);

function leadingIconProps(
  id: string,
  withIcon: boolean,
): Record<string, unknown> {
  if (id === "navigation" || id === "tabs")
    return {
      items: [
        {
          id: "one",
          label: id === "navigation" ? "Projects" : "Files",
          childrenStart: withIcon ? folderIcon : undefined,
        },
        { id: "two", label: "Activity", childrenEnd: activityIcon },
      ],
    };
  if (id === "tree")
    return {
      items: [
        {
          id: "src",
          label: "src",
          childrenStart: withIcon ? folderIcon : undefined,
          children: [{ id: "index", label: "index.ts", childrenEnd: fileIcon }],
        },
      ],
    };
  const childrenEnd = <Label size="xs">Details</Label>;
  const childrenStart = withIcon ? leadingIcon : undefined;
  if (id === "accordion")
    return {
      items: [
        {
          id: "one",
          label: "Section details",
          content: "Accordion content",
          chevronPosition: "end",
          childrenStart,
          childrenEnd,
        },
      ],
    };
  return {
    ...(id === "alert"
      ? { children: "Section details" }
      : { title: "Section details" }),
    subtitle: undefined,
    childrenStart,
    childrenEnd,
  };
}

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
  if (
    [
      "accordion",
      "heading",
      "alert",
      "toast",
      "list-item",
      "navigation",
      "tabs",
      "tree",
    ].includes(id)
  )
    rows.push({
      label: "Leading icon",
      values: [
        { label: "Without leading icon", props: leadingIconProps(id, false) },
        { label: "With leading icon", props: leadingIconProps(id, true) },
      ],
    });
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
  if (id === "checkbox")
    rows.push({
      label: "Cards",
      values: [{ label: "CheckboxGroup", props: { card: true } }],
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
  if (id === "heading")
    rows.push(
      {
        label: "title",
        values: [
          {
            label: "Text title",
            props: { title: "Workspace settings" },
          },
        ],
      },
      {
        label: "subtitle",
        values: [
          {
            label: "Supporting text",
            props: { subtitle: "Manage how your team works" },
          },
        ],
      },
    );
  if (id === "field")
    rows.push({
      label: "hintPlacement",
      values: [
        {
          label: "control",
          props: { orientation: "horizontal", hintPlacement: "control" },
        },
        {
          label: "label",
          props: { orientation: "horizontal", hintPlacement: "label" },
        },
      ],
    });
  if (id === "field")
    rows.push({
      label: "controlAlign",
      values: [
        {
          label: "start",
          props: {
            orientation: "horizontal",
            hintPlacement: "label",
            controlAlign: "start",
            label: "Email notifications",
            hint: "Get important workspace updates.",
            children: <Switch checked readOnly />,
          },
        },
        {
          label: "end",
          props: {
            orientation: "horizontal",
            hintPlacement: "label",
            controlAlign: "end",
            label: "Email notifications",
            hint: "Get important workspace updates.",
            children: <Switch checked readOnly />,
          },
        },
      ],
    });
  if (id === "field") {
    rows.push({
      label: "Child size override",
      values: [
        {
          label: "Small Field, large Input",
          props: {
            size: "sm",
            label: "Large control",
            hint: "The child overrides the Field scope.",
            children: <Input size="lg" value="Aster Studio" readOnly />,
          },
        },
      ],
    });
  }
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
          !rows.some(
            (row) =>
              row.label.toLocaleLowerCase() === prop.name.toLocaleLowerCase(),
          ),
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
