import * as React from "react";
import {
  Badge,
  Button,
  DropdownMenu,
  Indicator,
  Input,
  Skeleton,
  Text,
  Switch,
  Stat,
  View,
  type SelectGroup,
  type TreeProps,
} from "density-ui/react";
import { componentApiMetadata } from "density-ui/react/component-api";
import { densityColors, densityDepths } from "density-ui/core";
import getComponentDefaultProps, {
  getOverlayPreviewTrigger,
  selectionItems,
} from "./componentDefaultProps";
import { builtComponents } from "./componentIndex";
import { getCollectionPreviewScenarios } from "./collectionPreviewScenarios";
import { getComponentPreviewScenarios } from "./componentPreviewScenarios";
import ButtonEmphasisExample from "../../../www/src/components/examples/components/button/ButtonEmphasisExample";
import ToggleEmphasisExample from "../../../www/src/components/examples/components/toggle/ToggleEmphasisExample";
import InheritedEmphasisScopeExample from "../../../www/src/components/examples/styles/InheritedEmphasisScopeExample";
import { coloredActivityCells } from "../../../www/src/components/examples/components/heatmap/HeatmapExample";

import InfoHoverExample from "../../../www/src/components/examples/components/info-hover/InfoHoverExample";
import InfoHoverPopoverExample from "../../../www/src/components/examples/components/info-hover/InfoHoverPopoverExample";
import RulerCanvasExample from "../../../www/src/components/examples/components/ruler/RulerCanvasExample";
import RulerSpacingExample from "../../../www/src/components/examples/components/ruler/RulerSpacingExample";

import AvatarStartContentExample from "../../../www/src/components/examples/components/avatar/AvatarStartContentExample";
import AvatarEndContentExample from "../../../www/src/components/examples/components/avatar/AvatarEndContentExample";
import AvatarLogoExample from "../../../www/src/components/examples/components/avatar/AvatarLogoExample";

import ButtonPaddingExample from "../../../www/src/components/examples/components/button/ButtonPaddingExample";
import InfoHoverOverlayPaddingExample from "../../../www/src/components/examples/components/info-hover/InfoHoverOverlayPaddingExample";
import {
  verticalAlignColumns as tableVerticalAlignColumns,
  verticalAlignRows as tableVerticalAlignRows,
} from "../../../www/src/components/examples/components/table/TableVerticalAlignExample";
import {
  verticalAlignColumns as dataTableVerticalAlignColumns,
  verticalAlignRows as dataTableVerticalAlignRows,
  getVerticalAlignRowId,
} from "../../../www/src/components/examples/components/data-table/DataTableVerticalAlignExample";

type DocumentedProp = {
  name: string;
  values: Array<boolean | number | string>;
  declaredDefault?: string;
};

const physicalSizes = [
  "5xs",
  "4xs",
  "3xs",
  "2xs",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
];

const buttonTreatments = [
  { appearance: "filled", emphasis: "primary" },
  { appearance: "filled", emphasis: "secondary" },
  { appearance: "outline", emphasis: "primary" },
  { appearance: "outline", emphasis: "secondary" },
  { appearance: "ghost", emphasis: "primary" },
  { appearance: "ghost", emphasis: "secondary" },
  { appearance: "ghost", emphasis: "tertiary" },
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
  const childrenEnd = <Text size="xs">Details</Text>;
  const childrenStart = withIcon ? leadingIcon : undefined;
  if (id === "select") return { childrenStart };
  if (id === "list")
    return {
      items: [
        { id: "one", title: "Section details", childrenStart, childrenEnd },
      ],
    };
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
    title: "Section details",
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

const titlePairComponents = new Set([
  "alert",
  "heading",
  "toast",
  "timeline",
  "legend",
  "checkbox",
  "checkbox-group",
  "radio-group",
  "checkbox-cards",
  "radio-cards",
  "list",
  "select",
  "combobox",
  "dropdown-menu",
  "context-menu",
  "command",
]);

function titlePairExampleProps(id: string): Record<string, unknown> {
  if (id === "timeline")
    return {
      items: [
        { id: "saved", title: "Changes saved", subtitle: "Ready for review" },
      ],
    };
  if (id === "legend")
    return {
      items: [{ color: "success", title: "Revenue", subtitle: "$120k" }],
    };
  if (id === "list")
    return {
      items: [
        { id: "brief", title: "Project brief", subtitle: "Last edited today" },
      ],
    };
  if (["dropdown-menu", "context-menu"].includes(id))
    return {
      items: [
        { id: "open", title: "Open project", subtitle: "View project files" },
      ],
    };
  if (id === "command")
    return {
      items: [
        {
          id: "workspace",
          label: "Workspace",
          items: [
            {
              id: "open",
              title: "Open project",
              subtitle: "View project files",
              onSelect: () => {},
            },
          ],
        },
      ],
    };
  if (
    [
      "checkbox-group",
      "radio-group",
      "checkbox-cards",
      "radio-cards",
      "select",
      "combobox",
    ].includes(id)
  )
    return {
      items: selectionItems.map((item) => ({
        ...item,
        subtitle: "Workspace option",
      })),
    };
  return { title: "Workspace updates", subtitle: "Changes saved today" };
}

function wikiTreeProps(chevronPosition: "start" | "none") {
  return {
    "aria-label":
      chevronPosition === "none"
        ? "Wiki without chevrons"
        : "Wiki with chevrons",
    expandedIds: ["company"],
    items: [
      {
        id: "company",
        label: "Company",
        childrenStart: <span aria-hidden="true">🏢</span>,
        chevronPosition,
        children: [
          {
            id: "about",
            label: "About Aster",
            childrenStart: <span aria-hidden="true">📖</span>,
            chevronPosition,
          },
        ],
      },
    ],
  } satisfies TreeProps;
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
        values:
          prop.name === "size" &&
          ["Avatar", "MeterRadial"].includes(component.name)
            ? physicalSizes.filter((size) => prop.values?.includes(size))
            : prop.name.toLowerCase().endsWith("depth")
              ? densityDepths.filter((depth) =>
                  prop.values?.includes(String(depth)),
                )
              : getFinitePropValues(prop.values),
        declaredDefault: prop.defaultValue,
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
  isDefault?: boolean;
};
export type ComponentPreviewVariantRow = {
  label: string;
  values: ComponentPreviewVariant[];
  content?: React.ReactNode;
  demonstrates?: readonly string[];
};

function DismissableBadgeExample() {
  const [visible, setVisible] = React.useState(true);

  return visible ? (
    <Badge dismissable onDismiss={() => setVisible(false)}>
      Applied filter
    </Badge>
  ) : (
    <Button onClick={() => setVisible(true)}>Restore badge</Button>
  );
}

const textContentSamples: Record<
  string,
  { text: string; placeholder: string }
> = {
  "chat-input": {
    text: "Can you review this draft?",
    placeholder: "Write a message",
  },
  combobox: { text: "First", placeholder: "Search" },
  command: { text: "Settings", placeholder: "Type a command or search…" },
  field: { text: "Aster Studio", placeholder: "Enter a name" },
  input: { text: "Aster Studio", placeholder: "Enter a name" },
  textarea: {
    text: "Review the draft before Friday.",
    placeholder: "Add notes",
  },
};

const overflowTabItems = Array.from({ length: 12 }, (_, index) => ({
  id: String(index + 1),
  label: `Document ${index + 1}`,
}));

function getTextContentRow(id: string): ComponentPreviewVariantRow | undefined {
  const sample = textContentSamples[id];
  if (!sample) return;

  const states = [
    {
      label: "Prefilled",
      initialValue: sample.text,
      triggerLabel: "Open with prefilled text",
    },
    {
      label: "Placeholder",
      placeholder: sample.placeholder,
      triggerLabel: "Open with placeholder",
    },
    { label: "Empty", triggerLabel: "Open empty" },
  ];

  return {
    label: "Text content",
    values: states.map(({ label, initialValue, placeholder, triggerLabel }) => {
      if (id === "combobox") {
        return {
          label,
          props: {
            value: initialValue ? selectionItems[0] : null,
            placeholder,
          },
        };
      }
      if (id === "command") {
        return {
          label,
          props: { initialValue, placeholder: placeholder ?? "", triggerLabel },
        };
      }
      return { label, props: { initialValue, placeholder } };
    }),
  };
}

/**
 * Combines finite generated prop values with the gallery's intentional visual
 * and interaction scenarios. This is presentation policy, not public API.
 */
export function getComponentPreviewVariantRows(
  id: string,
): ComponentPreviewVariantRow[] {
  const rows: ComponentPreviewVariantRow[] = [
    { label: "Default", values: [{ label: "Default", props: {} }] },
    ...getCollectionPreviewScenarios(id),
    ...getComponentPreviewScenarios(id),
  ];
  if (titlePairComponents.has(id))
    rows.push({
      label: "textOrientation",
      values: ["vertical", "horizontal"].map((textOrientation) => ({
        label: textOrientation,
        props: { ...titlePairExampleProps(id), textOrientation },
      })),
    });
  if (id === "button")
    rows.push({
      label: "Padding and footprint",
      values: [],
      content: <ButtonPaddingExample />,
      demonstrates: ["padding"],
    });
  if (id === "button")
    rows.push({
      label: "square",
      values: [
        {
          label: "false",
          props: {
            square: false,
            children: leadingIcon,
            "aria-label": "Add item",
          },
        },
        {
          label: "true",
          props: {
            square: true,
            children: leadingIcon,
            "aria-label": "Add item",
          },
        },
      ],
    });
  if (id === "info-hover")
    rows.push({
      label: "Overlay padding",
      values: [],
      content: <InfoHoverOverlayPaddingExample />,
      demonstrates: ["padding"],
    });
  if (id === "info-hover")
    rows.push(
      {
        label: "Tooltip interaction",
        values: [],
        content: <InfoHoverExample />,
      },
      {
        label: "Popover interaction",
        values: [],
        content: <InfoHoverPopoverExample />,
      },
      {
        label: "hoverDelay",
        values: [
          { label: "0 ms", props: { hoverDelay: 0 } },
          { label: "600 ms", props: { hoverDelay: 600 } },
          { label: "1200 ms", props: { hoverDelay: 1200 } },
        ],
      },
      {
        label: "Content",
        values: [
          {
            label: "Rich popover",
            props: {
              popover: (
                <View padding="none" gap="md">
                  <Text>More information about this setting</Text>
                  <Button
                    nativeButton={false}
                    render={<a href="/docs/components/info-hover/" />}
                  >
                    Read the docs
                  </Button>
                </View>
              ),
            },
          },
        ],
      },
    );
  if (id === "keyboard-shortcut")
    rows.push({
      label: "keys",
      values: [
        { label: "Single key", props: { keys: ["F12"] } },
        {
          label: "Literal shortcut",
          props: { keys: ["⌘K"], "aria-label": "Command K" },
        },
        { label: "Shortcut", props: { keys: ["mod", "shift", "P"] } },
        { label: "Navigation", props: { keys: ["alt", "arrowLeft"] } },
      ],
    });
  if (id === "ruler")
    rows.push(
      {
        label: "Document canvas",
        values: [],
        content: <RulerCanvasExample />,
        demonstrates: ["cursor", "onCursorChange"],
      },
      {
        label: "Scale",
        values: [
          { label: "Fractional units", props: { unitsPerPixel: 0.5 } },
          { label: "Zoomed out", props: { unitsPerPixel: 4 } },
        ],
      },
      {
        label: "Four beats per bar",
        values: [],
        content: <RulerSpacingExample />,
        demonstrates: ["majorStep", "minorDivisions"],
      },
      {
        label: "Origin",
        values: [{ label: "Negative start", props: { start: -50 } }],
      },
      {
        label: "Length",
        values: [{ label: "160 px", props: { length: 160 } }],
      },
      {
        label: "Labels",
        values: [
          {
            label: "Centimeters",
            props: {
              unit: "cm",
              label: "Document scale",
              formatValue: (value: number) => value.toFixed(1),
            },
          },
        ],
        demonstrates: ["formatValue"],
      },
    );
  if (id === "command")
    rows.push(
      {
        label: "Empty results",
        values: [
          {
            label: "Custom empty message",
            props: {
              initialValue: "Publish",
              emptyLabel: "No commands match your search.",
              title: "Project commands",
              trigger: <Button>Open with no results</Button>,
            },
          },
        ],
        demonstrates: [
          "inputValue",
          "items",
          "onInputValueChange",
          "onOpenChange",
        ],
      },
      {
        label: "open",
        values: [
          {
            label: "Initially closed",
            props: { open: false, triggerLabel: "Open with its trigger" },
          },
          { label: "Open from caller state", props: { open: true } },
        ],
      },
    );
  if (id === "camera-preview")
    rows.push({
      label: "Playback controls",
      values: [
        {
          label: "Seek through the archive",
          props: { showMediaControls: true, seekable: true },
        },
      ],
      demonstrates: ["onFastForward", "onPlayingChange", "onRewind"],
    });
  if (id === "fade")
    rows.push({
      label: "size",
      values: [
        { label: "24 px", props: { size: "24px" } },
        { label: "64 px (default)", props: {} },
        { label: "112 px", props: { size: "112px" } },
      ],
    });
  if (id === "tooltip")
    rows.push({
      label: "hoverDelay",
      values: [150, 600, 1200].map((delay) => ({
        label: delay === 600 ? "600 ms (default)" : `${delay} ms`,
        props: {
          hoverDelay: delay === 600 ? undefined : delay,
          trigger: <Button>Hover for {delay} ms</Button>,
        },
      })),
    });
  if (id === "tabs")
    rows.push({
      label: "equalWidth",
      values: [
        { label: "Natural widths", equalWidth: false },
        { label: "Equal widths", equalWidth: true },
      ].map(({ label, equalWidth }) => ({
        label,
        props: {
          equalWidth,
          items: [
            { id: "one", label: "Files" },
            { id: "two", label: "Activity history" },
          ],
          style: { width: "18rem", maxWidth: "100%" },
        },
      })),
    });
  if (id === "tabs")
    rows.push({
      label: "listWrapper",
      demonstrates: ["listWrapper"],
      values: [
        { label: "Default tab strip" },
        {
          label: "Padded tab strip",
          listWrapper: (list: React.ReactNode) => (
            <View padding="md" border="block-end">
              {list}
            </View>
          ),
        },
      ].map(({ label, listWrapper }) => ({
        label,
        props: {
          "aria-label": label,
          items: [
            { id: "one", label: "Files", content: <Text>Project files</Text> },
            {
              id: "two",
              label: "Activity",
              content: <Text>Recent activity</Text>,
            },
          ],
          tabStyle: "button",
          radius: "full",
          listWrapper,
        },
      })),
    });
  if (id === "view")
    rows.push({
      label: "border",
      values: [
        { label: "Full outline", props: { border: "border" } },
        { label: "Bottom edge", props: { border: "block-end" } },
      ],
    });
  if (id === "tabs")
    rows.push({
      label: "Overflow",
      values: [
        {
          label: "Horizontal overflow",
          props: {
            "aria-label": "Horizontal overflow",
            items: overflowTabItems,
            value: "1",
            tabStyle: "well",
            appearance: "filled",
            emphasis: "secondary",
            style: { width: "16rem", maxWidth: "100%" },
          },
        },
        {
          label: "Vertical overflow",
          props: {
            "aria-label": "Vertical overflow",
            items: overflowTabItems,
            value: "1",
            tabStyle: "well",
            appearance: "filled",
            emphasis: "secondary",
            orientation: "vertical",
            style: { width: "10rem", height: "8rem", maxWidth: "100%" },
          },
        },
      ],
    });
  if (id === "button")
    rows.push(
      {
        label: "Appearance and emphasis",
        values: [],
        content: <ButtonEmphasisExample showFallbackNote={false} />,
      },
      {
        label: "Disabled appearance and emphasis",
        values: [],
        content: <ButtonEmphasisExample disabled showFallbackNote={false} />,
      },
      {
        label: "Selected appearance and emphasis",
        values: [],
        content: <ButtonEmphasisExample selected showFallbackNote={false} />,
      },
    );
  if (id === "toggle")
    rows.push({
      label: "Appearance and emphasis",
      values: [],
      content: <ToggleEmphasisExample />,
      demonstrates: ["appearance", "emphasis"],
    });
  if (id === "button" || id === "view")
    rows.push({
      label: "Property inheritance",
      values: [],
      content: <InheritedEmphasisScopeExample />,
    });
  if (id === "zoom")
    rows.push({
      label: "slider",
      demonstrates: ["sliderProps"],
      values: [
        { label: "Buttons only", props: { slider: false } },
        { label: "With slider", props: { slider: true } },
      ],
    });
  if (id === "empty-state" || id === "error-state")
    rows.push(
      {
        label: "Icon",
        values: [
          {
            label: "With icon",
            props: { icon: id === "error-state" ? activityIcon : folderIcon },
          },
        ],
      },
      {
        label: "Action",
        values: [
          {
            label: "With action",
            props: {
              action: {
                label: id === "error-state" ? "Try again" : "Invite employee",
                onClick: () => {},
              },
            },
          },
        ],
      },
    );
  if (id === "table" || id === "data-table") {
    const alignmentContent =
      id === "table"
        ? { columns: tableVerticalAlignColumns, rows: tableVerticalAlignRows }
        : {
            columns: dataTableVerticalAlignColumns,
            rows: dataTableVerticalAlignRows,
            getRowId: getVerticalAlignRowId,
            size: "lg",
            pagination: "never",
            scroll: false,
          };
    rows.push({
      label: "verticalAlign",
      values: [
        {
          label: "top",
          props: { ...alignmentContent, verticalAlign: "top" },
        },
        {
          label: "middle",
          props: { ...alignmentContent, verticalAlign: "middle" },
        },
        {
          label: "bottom",
          props: { ...alignmentContent, verticalAlign: "bottom" },
        },
      ],
    });
  }
  if (id === "data-table") {
    const defaults = getComponentDefaultProps(id);
    const columns = defaults.columns as Array<Record<string, unknown>>;
    rows.push(
      {
        label: "Selection",
        values: [
          {
            label: "Partial selection",
            props: {
              selectedRowIds: ["ada"],
              onSelectedRowIdsChange: () => {},
            },
          },
        ],
      },
      {
        label: "Semantic colors",
        values: [
          {
            label: "Rows and cells",
            props: {
              getRowColor: (row: { id: string }) =>
                row.id === "ada" ? "destructive" : undefined,
              columns: columns.map((column) =>
                column.id === "status"
                  ? {
                      ...column,
                      color: (row: { status: string }) =>
                        row.status === "Pending" ? "warning" : undefined,
                    }
                  : column,
              ),
            },
          },
        ],
      },
      {
        label: "States",
        values: [
          { label: "Loading", props: { loading: true } },
          {
            label: "Empty",
            props: { rows: [], emptyState: { title: "No employees" } },
          },
          {
            label: "Error",
            props: {
              error: {
                title: "Unable to load employees",
                action: { label: "Try again", onClick: () => {} },
              },
            },
          },
        ],
      },
      {
        label: "Page size",
        values: [{ label: "Two rows", props: { pageSize: 2 } }],
      },
      {
        label: "scroll",
        values: [
          { label: "Table scrolls", scroll: true },
          { label: "Container scrolls", scroll: false },
        ].map(({ label, scroll }) => ({
          label,
          props: {
            scroll,
            pagination: "never",
            scrollbarVisibility: "always",
            style: { height: "8rem", width: "100%" },
          },
        })),
      },
    );
  }
  if (id === "switch")
    rows.push({
      label: "Text labels",
      values: [
        { label: "With label", props: { children: "Enabled" } },
        { label: "Without label", props: {} },
      ],
    });
  if (id === "form-actions")
    rows.push(
      {
        label: "Action emphasis",
        values: buttonTreatments.map(({ appearance, emphasis }) => ({
          label: `${emphasis} ${appearance}`,
          props: {
            children: (
              <>
                <Button emphasis="secondary">Cancel</Button>
                <Button appearance={appearance} emphasis={emphasis}>
                  Save
                </Button>
              </>
            ),
          },
        })),
      },
      {
        label: "Action colors",
        values: densityColors.map((color) => ({
          label: color,
          props: {
            children: (
              <>
                <Button emphasis="secondary">Cancel</Button>
                <Button color={color} emphasis="primary">
                  Save
                </Button>
              </>
            ),
          },
        })),
      },
      {
        label: "Action states",
        values: [
          {
            label: "Disabled",
            props: {
              children: (
                <>
                  <Button emphasis="secondary">Cancel</Button>
                  <Button emphasis="primary" disabled>
                    Save
                  </Button>
                </>
              ),
            },
          },
          {
            label: "Working",
            props: {
              children: (
                <>
                  <Button emphasis="secondary">Cancel</Button>
                  <Button emphasis="primary" working>
                    Saving
                  </Button>
                </>
              ),
            },
          },
        ],
      },
      {
        label: "Wrapping",
        values: [
          {
            label: "Narrow action row",
            props: {
              style: { width: "10rem", maxWidth: "100%" },
              children: (
                <>
                  <Button emphasis="secondary">Cancel</Button>
                  <Button emphasis="secondary">Save draft</Button>
                  <Button emphasis="primary">Publish</Button>
                </>
              ),
            },
          },
        ],
      },
    );
  if (id === "window") {
    rows.push(
      {
        label: "Toolbar slots",
        values: ["mac", "windows", "none"].map((osControls) => ({
          label: osControls,
          props: {
            osControls,
            header: undefined,
            headerStart: <Button appearance="ghost">Back</Button>,
            headerCenter: <Text>Project workspace</Text>,
            headerEnd: <Button appearance="ghost">Share</Button>,
          },
        })),
      },
      {
        label: "osControls",
        values: ["none", "mac", "windows"].map((osControls) => ({
          label: osControls,
          props: {
            osControls,
            header: (
              <View padding="md">
                <Text>Workspace</Text>
              </View>
            ),
          },
        })),
      },
      {
        label: "trafficLightsColor",
        values: ["color", "gray"].map((trafficLightsColor) => ({
          label: trafficLightsColor,
          props: { osControls: "mac", trafficLightsColor },
        })),
      },
      {
        label: "maximized",
        values: [false, true].map((maximized) => ({
          label: String(maximized),
          props: { osControls: "windows", maximized },
        })),
      },
      {
        label: "Tall header",
        values: ["mac", "windows"].map((osControls) => ({
          label: osControls,
          props: {
            osControls,
            header: (
              <View padding="md" style={{ height: "5rem" }}>
                <Skeleton style={{ height: "100%" }} />
              </View>
            ),
          },
        })),
      },
    );
  }
  const textContentRow = getTextContentRow(id);
  if (textContentRow) rows.push(textContentRow);
  if (id === "avatar") {
    rows.push(
      {
        label: "Content",
        values: [
          { label: "No initials", props: { fallback: "" } },
          { label: "One initial", props: { fallback: "S" } },
          { label: "Many initials", props: { fallback: "SPL" } },
          {
            label: "Photo source",
            props: { fallback: "S", src: "/avatar.webp" },
          },
        ],
      },
      {
        label: "Start content",
        values: [],
        content: <AvatarStartContentExample />,
        demonstrates: ["childrenStart"],
      },
      {
        label: "End content",
        values: [],
        content: <AvatarEndContentExample />,
        demonstrates: ["childrenEnd"],
      },
      {
        label: "Company logos",
        values: [],
        content: <AvatarLogoExample />,
      },
      {
        label: "Ring spacing",
        values: (["md", "lg"] as const).map((size) => ({
          label:
            size === "md" ? "Medium, flush ring" : "Large, ring with a gap",
          props: {
            size,
            src: "/avatar.webp",
            color: "blue",
          },
        })),
      },
      {
        label: "color",
        values: densityColors.map((color) => ({
          label: color[0].toUpperCase() + color.slice(1),
          props: { color },
        })),
      },
    );
  }
  if (id === "badge") {
    rows.push({
      label: "onDismiss",
      values: [],
      content: <DismissableBadgeExample />,
      demonstrates: ["onDismiss", "dismissable"],
    });
    rows.push({
      label: "Icon content",
      values: [
        { label: "Text only", props: { children: "Complete" } },
        {
          label: "Leading icon",
          props: { children: "Complete", childrenStart: leadingIcon },
        },
        {
          label: "Trailing icon",
          props: { children: "Complete", childrenEnd: leadingIcon },
        },
        {
          label: "Both sides",
          props: {
            children: "Complete",
            childrenStart: leadingIcon,
            childrenEnd: leadingIcon,
          },
        },
        {
          label: "Icon only",
          props: {
            children: undefined,
            childrenStart: leadingIcon,
            role: "img",
            "aria-label": "Complete",
          },
        },
      ],
    });
    rows.push({
      label: "Colored icons",
      values: [
        { label: "Filled success", appearance: "filled", color: "success" },
        { label: "Filled gray", appearance: "filled" },
        { label: "Filled red", appearance: "filled", color: "red" },
        {
          label: "Outline success",
          appearance: "outline",
          color: "success",
          emphasis: "secondary",
        },
        {
          label: "Ghost success",
          appearance: "ghost",
          color: "success",
          emphasis: "secondary",
        },
      ].map(({ label, ...treatment }) => ({
        label,
        props: {
          ...treatment,
          children: "Complete",
          childrenStart: leadingIcon,
        },
      })),
    });
    rows.push({
      label: "Icon only",
      values: ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"].map(
        (size) => ({
          label: size,
          props: {
            children: undefined,
            childrenStart: leadingIcon,
            size,
            role: "img",
            "aria-label": `Complete at ${size}`,
          },
        }),
      ),
    });
  }
  if (id === "meter-linear" || id === "meter-radial")
    rows.push(
      {
        label: "Readings",
        values: [
          { label: "Empty", props: { value: 0, showValue: true } },
          { label: "Full", props: { value: 100, showValue: true } },
          {
            label: "Over capacity",
            props: {
              value: 120,
              showValue: true,
              valueText: "120 GB used of 100 GB capacity",
            },
          },
        ],
      },
      {
        label: "Segmentation",
        values: [
          { label: "Continuous", props: { value: 62, showValue: true } },
          {
            label: "Equal blocks",
            props: { value: 62, segments: 10, showValue: true },
          },
        ],
      },
      {
        label: "Stacked quantities",
        values: [
          {
            label: "Storage categories",
            props: {
              items: [
                { label: "Apps", value: 35 },
                { label: "Photos", value: 25 },
                { label: "Documents", value: 15 },
              ],
              showValue: true,
              "aria-label": "Storage used by apps, photos, and documents",
            },
          },
          {
            label: "Over capacity",
            props: {
              items: [
                { label: "Apps", value: 60 },
                { label: "Photos", value: 40 },
                { label: "Documents", value: 20 },
              ],
              showValue: true,
              valueText: "120 GB used of 100 GB capacity",
            },
          },
        ],
      },
    );
  if (id === "meter-linear")
    rows.push(
      {
        label: "Color thresholds",
        values: [30, 80, 98].map((value) => ({
          label: value + "%",
          props: {
            value,
            thickness: "lg",
            thresholds: [
              { from: 0, color: "green" },
              { from: 75, color: "yellow" },
              { from: 95, color: "red" },
            ],
          },
        })),
      },
      {
        label: "Direction",
        values: [
          { label: "Left to right", props: { dir: "ltr" } },
          { label: "Right to left", props: { dir: "rtl" } },
        ],
      },
    );
  if (id === "meter-radial")
    rows.push(
      {
        label: "Arc",
        values: [
          { label: "Full ring", props: { showValue: true } },
          {
            label: "Partial arc",
            props: { sweepAngle: 240, showValue: true },
          },
          {
            label: "Segmented arc",
            props: { sweepAngle: 240, segments: 10 },
          },
        ],
      },
      {
        label: "Center content",
        values: [
          {
            label: "Custom reading",
            props: {
              children: <Stat value={60} unit="GB" size="lg" />,
              valueText: "60 GB used of 100 GB capacity",
            },
          },
        ],
      },
    );
  if (id === "input")
    rows.push({
      label: "Add-ons",
      values: [
        { label: "Leading icon", props: { childrenStart: leadingIcon } },
        { label: "Trailing text", props: { childrenEnd: ".com" } },
        {
          label: "Both sides",
          props: { childrenStart: "https://", childrenEnd: ".com" },
        },
      ],
    });
  if (["date-picker", "time-picker", "color-picker"].includes(id)) {
    rows.push({
      label: "Native form states",
      values: [
        { label: "Disabled", props: { disabled: true } },
        { label: "Read only", props: { readOnly: true } },
        { label: "Required", props: { required: true } },
        { label: "Empty", props: { initialValue: "" } },
        ...(id === "color-picker"
          ? []
          : [
              {
                label: "Bounds and step",
                props:
                  id === "date-picker"
                    ? { min: "2026-11-01", max: "2026-11-30", step: 1 }
                    : { min: "09:00", max: "17:00", step: 900 },
              },
            ]),
      ],
    });
  }
  if (id === "number-input")
    rows.push({
      label: "Numeric content",
      values: [
        { label: "Decimal with unit", props: { childrenEnd: "px" } },
        { label: "Empty", props: { initialValue: null, placeholder: "0" } },
      ],
    });
  if (id === "list")
    rows.push({
      label: "Hover actions",
      values: [
        {
          label: "Static row with a separate action",
          props: {
            "aria-label": "Archived files",
            items: [
              {
                id: "notes",
                title: "Archived notes",
                childrenEnd: (
                  <Button
                    appearance="ghost"
                    hoverVisibility="hover"
                    size="sm"
                    type="button"
                  >
                    View notes
                  </Button>
                ),
              },
            ],
          },
        },
      ],
    });
  if (
    [
      "accordion",
      "heading",
      "alert",
      "toast",
      "list",
      "select",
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
  if (id === "dropdown-menu")
    rows.push({
      label: "Separators",
      values: [
        {
          label: "Grouped actions",
          props: {
            items: [
              { id: "open", title: "Open" },
              { id: "rename", title: "Rename" },
              { type: "separator", id: "sharing" },
              { id: "share", title: "Share" },
              { id: "copy", title: "Copy link" },
              { type: "separator", id: "destructive" },
              { id: "delete", title: "Delete", color: "destructive" },
            ],
          },
        },
      ],
    });
  if (id === "dropdown-menu" || id === "context-menu")
    rows.push({
      label: id === "dropdown-menu" ? "Trigger and item icons" : "Item slots",
      values: [
        {
          label: "Leading and trailing content",
          props: {
            ...(id === "dropdown-menu"
              ? {
                  trigger: (
                    <Button>
                      {folderIcon}
                      Open
                    </Button>
                  ),
                }
              : {}),
            items: [
              {
                id: "open",
                title: "Open",
                childrenStart: folderIcon,
                childrenEnd: "⌘O",
              },
              {
                id: "delete",
                title: "Delete",
                color: "destructive",
                childrenStart: fileIcon,
              },
              {
                id: "disabled",
                title: "Unavailable",
                disabled: true,
                childrenStart: folderIcon,
              },
            ],
          },
        },
      ],
    });
  if (id === "tree")
    rows.push({
      label: "Chevron spacing",
      values: [
        { label: "Visible chevrons", props: wikiTreeProps("start") },
        { label: "Hidden chevrons", props: wikiTreeProps("none") },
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
  if (id === "checkbox-cards" || id === "radio-cards")
    rows.push(
      {
        label: "rows",
        values: [
          { label: "1", props: { rows: 1 } },
          { label: "2", props: { rows: 2 } },
          { label: "3", props: { rows: 3 } },
        ],
      },
      {
        label: "content",
        values: [
          {
            label: "Custom layout",
            props: {
              items: selectionItems.map((item) => ({
                value: item.value,
                disabled: item.disabled,
                content: (
                  <View
                    orientation={
                      id === "checkbox-cards" ? "vertical" : "horizontal"
                    }
                    align="start"
                    gap="sm"
                    padding="none"
                  >
                    {id === "checkbox-cards"
                      ? React.cloneElement(folderIcon, {
                          width: 32,
                          height: 32,
                        })
                      : folderIcon}
                    <View gap="xs" padding="none">
                      <Text title>{item.title}</Text>
                      <Text size="sm" emphasis="secondary">
                        Custom workspace content
                      </Text>
                    </View>
                  </View>
                ),
              })),
            },
          },
        ],
      },
    );
  if (
    [
      "checkbox",
      "checkbox-group",
      "radio-group",
      "checkbox-cards",
      "radio-cards",
    ].includes(id)
  ) {
    const props =
      id === "checkbox"
        ? { subtitle: "Receive a weekly summary of workspace activity." }
        : {
            items: [
              {
                value: "first",
                title: "Email",
                subtitle: "Receive a weekly summary of workspace activity.",
              },
              {
                value: "second",
                title: "Push",
                subtitle: "See updates on your device as they happen.",
              },
              {
                value: "third",
                title: "SMS",
                subtitle: "Text message notifications are unavailable.",
                disabled: true,
              },
            ],
          };
    rows.push({
      label: "subtitle",
      values:
        id === "checkbox-cards" || id === "radio-cards"
          ? [
              { label: "Without indicators", props },
              {
                label: "With indicators",
                props: { ...props, showIndicator: true },
              },
            ]
          : [{ label: "Supporting text", props }],
    });
  }
  if (id === "camera-preview")
    rows.push(
      {
        label: "childrenStart",
        values: [
          {
            label: "Status indicator",
            props: { childrenStart: <Indicator color="success" /> },
          },
        ],
      },
      {
        label: "childrenEnd",
        values: [
          {
            label: "Options menu",
            props: {
              childrenEnd: (
                <DropdownMenu
                  align="end"
                  items={[
                    { id: "details", title: "Camera details" },
                    { id: "archive", title: "View archive" },
                  ]}
                  trigger={
                    <Button
                      square
                      size="2xs"
                      appearance="ghost"
                      emphasis="primary"
                      aria-label="Camera options"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        width="14"
                        height="14"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <circle cx="3" cy="8" r="1.25" />
                        <circle cx="8" cy="8" r="1.25" />
                        <circle cx="13" cy="8" r="1.25" />
                      </svg>
                    </Button>
                  }
                />
              ),
            },
          },
        ],
      },
    );
  if (id === "canvas")
    rows.push({
      label: "Plain background",
      values: [{ label: "No pattern", props: { background: null } }],
    });
  if (id === "map-compass")
    rows.push({
      label: "angle",
      values: [
        { label: "0°", props: { angle: 0 } },
        { label: "45°", props: { angle: 45 } },
        { label: "135°", props: { angle: 135 } },
        { label: "270°", props: { angle: 270 } },
      ],
    });
  if (id === "map-location-dot")
    rows.push({
      label: "accuracyRadius",
      values: [
        {
          label: "16 px",
          props: { accuracyRadius: 16, style: { margin: 32 } },
        },
        {
          label: "32 px",
          props: { accuracyRadius: 32, style: { margin: 32 } },
        },
      ],
    });
  if (id === "map-scale")
    rows.push(
      {
        label: "metersPerPixel",
        values: [
          { label: "2 m/px", props: { metersPerPixel: 2 } },
          { label: "25 m/px", props: { metersPerPixel: 25 } },
        ],
      },
      {
        label: "maxWidth",
        values: [
          { label: "72 px", props: { maxWidth: 72 } },
          { label: "120 px", props: { maxWidth: 120 } },
        ],
      },
    );
  if (
    [
      "area-chart",
      "bar-chart",
      "heatmap",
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
  if (id === "area-chart" || id === "line-chart")
    rows.push({
      label: "scrubber",
      values: [
        { label: "Full chart without a dot", props: { scrubber: false } },
        {
          label: "Sparkline with a dot",
          props: { scrubber: true, spark: true },
        },
      ],
    });
  if (id === "heatmap")
    rows.push({
      label: "Color modes",
      values: [
        { label: "Default color", props: {} },
        { label: "Chart-wide color", props: { color: "chart-3" } },
        {
          label: "Individual cell colors",
          props: { data: coloredActivityCells },
        },
      ],
    });
  if (
    [
      "alert-dialog",
      "context-menu",
      "dialog",
      "drawer",
      "dropdown-menu",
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
            trigger: getOverlayPreviewTrigger(id, true),
          },
        },
      ],
    });
  if (id === "button")
    rows.push(
      {
        label: "Working size",
        values: (
          finitePreviewPropsByComponent[id]?.find(
            (prop) => prop.name === "size",
          )?.values ?? []
        ).map((size) => ({
          label: String(size),
          props: { working: true, size, children: "Working" },
        })),
      },
      {
        label: "Working shape",
        values: [
          {
            label: "Square",
            props: {
              working: true,
              square: true,
              children: leadingIcon,
              "aria-label": "Add item",
            },
          },
          {
            label: "Circle",
            props: {
              working: true,
              square: true,
              radius: "full",
              children: leadingIcon,
              "aria-label": "Add item",
            },
          },
        ],
      },
    );
  if (id === "button")
    rows.push({
      label: "color",
      values: densityColors.flatMap((color) =>
        buttonTreatments
          .filter(({ appearance }) => appearance !== "ghost")
          .map(({ appearance, emphasis }) => ({
            label: `${color} ${emphasis} ${appearance}`,
            props: { color, appearance, emphasis },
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
  if (id === "select") {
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
                  { value: "apple", title: "Apple" },
                  { value: "pear", title: "Pear" },
                ],
              },
              {
                label: "Vegetables",
                items: [
                  { value: "carrot", title: "Carrot" },
                  { value: "broccoli", title: "Broccoli" },
                ],
              },
            ] satisfies SelectGroup[],
            value: "apple",
          },
        },
      ],
    });
    rows.push({
      label: "Option icons",
      values: [
        {
          label: "Leading content on options",
          props: {
            items: [
              { value: "folder", title: "Folder", childrenStart: folderIcon },
              { value: "file", title: "File", childrenStart: fileIcon },
            ],
            value: "folder",
          },
        },
      ],
    });
  }
  if (id === "marquee")
    rows.push({
      label: "speed",
      values: [
        { label: "20 px/s", props: { speed: 20 } },
        { label: "80 px/s", props: { speed: 80 } },
        { label: "stopped", props: { speed: 0 } },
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
          !(
            (id === "button" || id === "toggle") &&
            (prop.name === "emphasis" || prop.name === "appearance")
          ),
      )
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
          props: {
            ...(prop.name === "fieldOrientation"
              ? {
                  label:
                    getComponentDefaultProps(id, { fieldOrientation: value })
                      .label ?? "Field label",
                }
              : {}),
            [prop.name]: value,
            ...(id === "table" && prop.name === "radius"
              ? { border: "border" }
              : {}),
            ...(id === "camera-preview" && prop.name === "playing"
              ? { showMediaControls: true }
              : {}),
            ...(id === "command" && prop.name === "backdrop"
              ? {
                  triggerLabel: value
                    ? "Open with backdrop"
                    : "Open without backdrop",
                }
              : {}),
          },
        })),
      })),
  );
  return rows.map((row) => {
    const prop = finitePreviewPropsByComponent[id]?.find(
      (candidate) => candidate.name.toLowerCase() === row.label.toLowerCase(),
    );
    const defaultValue = prop && getLiteralDefault(prop);
    if (!prop || defaultValue === undefined) return row;
    return {
      ...row,
      values: row.values.map((variant) => ({
        ...variant,
        isDefault:
          variant.props[prop.name] !== undefined &&
          String(variant.props[prop.name]) === String(defaultValue),
      })),
    };
  });
}

function getLiteralDefault(
  prop: DocumentedProp,
): boolean | string | number | undefined {
  if (prop.declaredDefault === undefined) return;
  try {
    const value: unknown = JSON.parse(prop.declaredDefault);
    if (
      typeof value === "string" ||
      typeof value === "boolean" ||
      typeof value === "number"
    )
      return value;
  } catch {
    // Editorial defaults can be unquoted finite values; expressions stay unresolved.
    if (prop.values.includes(prop.declaredDefault)) return prop.declaredDefault;
  }
}
