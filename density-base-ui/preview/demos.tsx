import * as React from "react";
import {
  Accordion,
  Alert,
  AlertDialog,
  AreaChart,
  Avatar,
  Badge,
  BarChart,
  Breadcrumb,
  Button,
  ButtonGroup,
  ChatInput,
  ChatMessage,
  Checkbox,
  CheckboxGroup,
  Close,
  Combobox,
  Command,
  Content,
  ContextMenu,
  Dialog,
  Dot,
  Drawer,
  Fade,
  Field,
  FormActions,
  Heading,
  Histogram,
  Input,
  Label,
  LineChart,
  ListItem,
  MacTrafficLights,
  Navigation,
  NumberAnimation,
  Pagination,
  Panel,
  PieChart,
  Popover,
  PreviewCard,
  Progress,
  RadioGroup,
  ResizeRail,
  ScatterPlot,
  ScrollArea,
  Select,
  Separator,
  Skeleton,
  Slider,
  Spinner,
  Stat,
  Switch,
  Table,
  Tabs,
  TextAnimation,
  Textarea,
  Timeline,
  Toast,
  Toggle,
  ToggleGroup,
  Toolbar,
  Tooltip,
  Tree,
  View,
  Window,
} from "density-base-ui";
import { documentedPropsByComponent } from "./documentedProps";

const items = [
  { value: "first", label: "First" },
  { value: "second", label: "Second" },
  { value: "disabled", label: "Disabled", disabled: true },
];
const chartData = [
  { x: "Mon", y: 12 },
  { x: "Tue", y: 18 },
  { x: "Wed", y: 15 },
];
const valueData = [
  { label: "Alpha", value: 24 },
  { label: "Beta", value: 16 },
  { label: "Gamma", value: 9 },
];

const implementations: Record<string, React.ElementType> = {
  accordion: Accordion,
  "alert-dialog": AlertDialog,
  alert: Alert,
  "area-chart": AreaChart,
  avatar: Avatar,
  badge: Badge,
  "bar-chart": BarChart,
  breadcrumb: Breadcrumb,
  button: Button,
  "button-group": ButtonGroup,
  "chat-input": ChatInput,
  "chat-message": ChatMessage,
  checkbox: Checkbox,
  "checkbox-group": CheckboxGroup,
  close: Close,
  combobox: Combobox,
  command: Command,
  content: Content,
  "context-menu": ContextMenu,
  dialog: Dialog,
  dot: Dot,
  drawer: Drawer,
  fade: Fade,
  field: Field,
  "form-actions": FormActions,
  heading: Heading,
  histogram: Histogram,
  input: Input,
  label: Label,
  "line-chart": LineChart,
  "list-item": ListItem,
  "mac-traffic-lights": MacTrafficLights,
  navigation: Navigation,
  "number-animation": NumberAnimation,
  pagination: Pagination,
  panel: Panel,
  "pie-chart": PieChart,
  popover: Popover,
  "preview-card": PreviewCard,
  progress: Progress,
  "radio-group": RadioGroup,
  "resize-rail": ResizeRail,
  "scatter-plot": ScatterPlot,
  "scroll-area": ScrollArea,
  select: Select,
  separator: Separator,
  skeleton: Skeleton,
  slider: Slider,
  spinner: Spinner,
  stat: Stat,
  switch: Switch,
  table: Table,
  tabs: Tabs,
  "text-animation": TextAnimation,
  textarea: Textarea,
  timeline: Timeline,
  toast: Toast,
  toggle: Toggle,
  "toggle-group": ToggleGroup,
  toolbar: Toolbar,
  tooltip: Tooltip,
  tree: Tree,
  view: View,
  window: Window,
};

function commonProps(id: string): Record<string, unknown> {
  const button = <button type="button">Open</button>;
  const onChange = () => {};
  switch (id) {
    case "accordion":
      return {
        items: [
          {
            id: "one",
            label: "Section",
            content: "Accordion content",
            chevronPosition: "start",
          },
        ],
        defaultValue: ["one"],
      };
    case "alert-dialog":
    case "dialog":
    case "drawer":
      return {
        trigger: button,
        title: "Dialog title",
        subtitle: "Representative overlay",
        actions: [{ label: "Save" }],
        children: "Dialog content",
      };
    case "area-chart":
    case "line-chart":
    case "scatter-plot":
      return {
        "aria-label": "Weekly activity",
        data: chartData,
        height: 160,
        title: "Activity",
      };
    case "bar-chart":
      return {
        "aria-label": "Weekly activity",
        data: valueData,
        height: 160,
        title: "Activity",
      };
    case "histogram":
      return {
        "aria-label": "Distribution",
        data: chartData.map((point) => point.y),
        height: 160,
        title: "Distribution",
      };
    case "pie-chart":
      return {
        "aria-label": "Share",
        data: valueData,
        height: 160,
        title: "Share",
      };
    case "radio-group":
      return {
        "aria-label": "Options",
        items,
        value: "first",
        onValueChange: onChange,
      };
    case "breadcrumb":
      return {
        items: [{ href: "#home", label: "Home" }, { label: "Current" }],
      };
    case "button-group":
      return {
        children: (
          <>
            <Button>First</Button>
            <Button>Second</Button>
          </>
        ),
      };
    case "chat-input":
      return { "aria-label": "Message", placeholder: "Write a message" };
    case "chat-message":
      return {
        author: "agent",
        children: "A representative message",
        time: "10:42 AM",
      };
    case "checkbox":
      return { checked: true, onCheckedChange: onChange, children: "Enabled" };
    case "checkbox-group":
      return {
        "aria-label": "Options",
        items,
        value: ["first"],
        onValueChange: onChange,
      };
    case "combobox":
      return {
        items,
        value: "first",
        onValueChange: onChange,
        label: "Choice",
        placeholder: "Search",
      };
    case "content":
      return {
        children: (
          <>
            <h1>Release notes</h1>
            <p data-dn-emphasis="secondary">
              Density components keep compact product text readable inside dense
              panels, previews, and editorial surfaces.{" "}
              <a href="#content">Read more</a> about <code>Content</code>.
            </p>
            <h2>Typography</h2>
            <ul>
              <li>Shared spacing for paragraphs and lists</li>
              <li>Theme-aware headings, links, and body copy</li>
            </ul>
            <blockquote>
              Keep rich text readable without making the surrounding product
              feel editorial.
            </blockquote>
          </>
        ),
      };
    case "context-menu":
      return { trigger: button, items: [{ id: "rename", label: "Rename" }] };
    case "field":
      return {
        label: "Field label",
        hint: "Helpful hint",
        children: <Input defaultValue="Value" />,
      };
    case "input":
      return { defaultValue: "Value", "aria-label": "Input" };
    case "list-item":
      return { title: "List item", subtitle: "Supporting text" };
    case "navigation":
      return {
        items: [
          { id: "one", label: "One" },
          { id: "two", label: "Two" },
        ],
        activeId: "one",
        onActiveIdChange: onChange,
      };
    case "pagination":
      return { page: 2, pageCount: 5, onPageChange: onChange };
    case "popover":
    case "preview-card":
      return {
        trigger: button,
        title: "Preview",
        children: "Representative overlay content",
      };
    case "progress":
      return { value: 60, "aria-label": "Progress" };
    case "radio":
      return {
        "aria-label": "Choice",
        items,
        value: "first",
        onValueChange: onChange,
      };
    case "scroll-area":
      return {
        children: (
          <View gap="sm" padding="sm">
            <strong>Recent activity</strong>
            <span>Project brief shared with the team</span>
            <span>Design review scheduled for tomorrow</span>
            <span>Preview build finished successfully</span>
            <span>Release notes are ready for review</span>
            <span>Customer feedback added to the backlog</span>
            <span>Next milestone is ready to plan</span>
          </View>
        ),
        scrollbarVisibility: "always",
        style: { height: "12rem" },
      };
    case "skeleton":
      return {};
    case "spinner":
      return { label: "Loading results" };
    case "select":
      return {
        items,
        value: "first",
        onValueChange: onChange,
        triggerLabel: "Choose",
      };
    case "slider":
      return {
        value: 45,
        onValueChange: onChange,
        "aria-label": "Value",
        showValue: true,
      };
    case "switch":
      return { checked: true, onCheckedChange: onChange, children: "Enabled" };
    case "table":
      return {
        columns: [
          { key: "name", header: "Name" },
          { key: "value", header: "Value" },
        ],
        rows: [
          { name: { content: "Alpha", padding: "lg" }, value: "24" },
          { name: "Beta", value: "16" },
        ],
      };
    case "tabs":
      return {
        items: [
          { id: "one", label: "One", content: "First panel" },
          { id: "two", label: "Two", content: "Second panel" },
        ],
        value: "one",
        onValueChange: onChange,
      };
    case "textarea":
      return {
        defaultValue: "Representative text",
        "aria-label": "Notes",
      };
    case "timeline":
      return {
        "aria-label": "Activity",
        items: [
          {
            id: "one",
            title: "Created",
            meta: "Just now",
          },
        ],
      };
    case "toast":
      return { title: "Saved", subtitle: "Changes are live" };
    case "toggle":
      return { pressed: true, onPressedChange: onChange, children: "Selected" };
    case "toggle-group":
      return {
        children: (
          <>
            <Toggle pressed onPressedChange={onChange}>
              Day
            </Toggle>
            <Toggle pressed={false} onPressedChange={onChange}>
              Week
            </Toggle>
          </>
        ),
      };
    case "toolbar":
      return {
        childrenStart: <ToolbarSkeletonGroup />,
        childrenMiddle: <ToolbarMiddleSkeleton />,
        childrenEnd: <ToolbarSkeletonGroup />,
      };
    case "tooltip":
      return { trigger: button, content: "Helpful tooltip" };
    case "tree":
      return {
        "aria-label": "Files",
        items: [
          {
            id: "src",
            label: "src",
            children: [{ id: "index", label: "index.ts" }],
          },
        ],
        expandedIds: ["src"],
        onExpandedIdsChange: onChange,
      };
    default:
      return {
        children:
          id === "heading" ? "Component heading" : "Representative content",
      };
  }
}

function ToolbarSkeletonGroup() {
  return (
    <>
      <Skeleton style={{ width: "var(--dn-size-current-height)" }} />
      <Skeleton style={{ width: "var(--dn-size-current-height)" }} />
    </>
  );
}

function ToolbarMiddleSkeleton() {
  return (
    <Skeleton style={{ width: "calc(var(--dn-size-current-height) * 5)" }} />
  );
}

export function ComponentDemo({ id }: { id: string }) {
  if (id === "command") return <CommandGalleryDemo />;

  const Component = implementations[id];
  if (!Component) return <p>Demo registration is missing.</p>;
  const hasWideInstances = [
    "area-chart",
    "bar-chart",
    "histogram",
    "line-chart",
    "pie-chart",
    "scatter-plot",
  ].includes(id);
  return (
    <View gap="lg" padding="none">
      {getVariantRows(id).map((variant, index) => (
        <View
          aria-label={variant.label}
          data-gallery-variant=""
          gap="sm"
          key={variant.label}
          padding="none"
        >
          {index > 0 ? <Separator /> : null}
          <h2>{variant.label}</h2>
          <View
            align="start"
            gap="lg"
            orientation="horizontal"
            padding="none"
            wrap
          >
            {variant.values.map((value) => (
              <View
                gap="xs"
                key={value.label}
                padding="none"
                style={
                  hasWideInstances
                    ? { flex: "1 1 100%", minWidth: 0 }
                    : { minWidth: "max-content", width: "auto" }
                }
              >
                <Label size="xs">{value.label}</Label>
                {React.createElement(Component, {
                  ...commonProps(id),
                  ...value.props,
                })}
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

function CommandGalleryDemo() {
  const [open, setOpen] = React.useState(false);
  const [inputValue, setInputValue] = React.useState("");

  return (
    <Command
      inputValue={inputValue}
      items={[
        {
          id: "actions",
          label: "Actions",
          items: [
            { id: "open", label: "Open project", onSelect: () => {} },
            { id: "settings", label: "Settings", onSelect: () => {} },
          ],
        },
      ]}
      onInputValueChange={setInputValue}
      onOpenChange={setOpen}
      open={open}
      trigger={<Button>Open</Button>}
    />
  );
}

export const registeredComponentIds = Object.keys(implementations);

type Variant = { label: string; props: Record<string, unknown> };
type VariantRow = { label: string; values: Variant[] };
const sizeValues = ["xs", "sm", "md", "lg", "xl"].map((size) => ({
  label: size,
  props: { size },
}));
const emphasisValues = [
  "primary",
  "secondary",
  "outline",
  "ghost-primary",
  "ghost-secondary",
  "ghost-tertiary",
].map((emphasis) => ({ label: emphasis, props: { emphasis } }));
const colorValues = ["default", "success", "warning", "destructive"].map(
  (color) => ({ label: color, props: color === "default" ? {} : { color } }),
);
const orientationValues = ["horizontal", "vertical"].map((orientation) => ({
  label: orientation,
  props: { orientation },
}));

function finiteVariants(
  id: string,
  propName: string,
  fallback: Variant[],
): Variant[] {
  const values = documentedPropsByComponent[id]?.find(
    (prop) => prop.name === propName,
  )?.values;
  return values?.length
    ? values.map((value) => ({
        label: String(value),
        props: { [propName]: value },
      }))
    : fallback;
}

export function getVariantRows(id: string): VariantRow[] {
  const rows: VariantRow[] = [
    { label: "Default", values: [{ label: "Default", props: {} }] },
  ];
  if (
    [
      "button",
      "badge",
      "checkbox",
      "input",
      "label",
      "list-item",
      "progress",
      "radio",
      "select",
      "slider",
      "spinner",
      "stat",
      "switch",
      "textarea",
      "toggle",
    ].includes(id)
  )
    rows.push({
      label: "Sizes",
      values: finiteVariants(id, "size", sizeValues),
    });
  if (
    [
      "button",
      "badge",
      "checkbox",
      "input",
      "label",
      "progress",
      "radio-group",
      "select",
      "switch",
      "textarea",
      "toggle",
      "alert",
    ].includes(id)
  )
    rows.push({
      label: "Emphasis",
      values: finiteVariants(id, "emphasis", emphasisValues),
    });
  if (
    [
      "alert",
      "badge",
      "button",
      "dot",
      "pie-chart",
      "timeline",
      "toast",
    ].includes(id)
  )
    rows.push({
      label: "Colors",
      values: finiteVariants(id, "color", colorValues),
    });
  if (
    ["navigation", "separator", "spinner", "tabs", "toolbar", "view"].includes(
      id,
    )
  )
    rows.push({
      label: "Orientation",
      values: finiteVariants(id, "orientation", orientationValues),
    });
  if (["button", "checkbox", "switch", "toggle"].includes(id))
    rows.push({
      label: "States",
      values: [
        {
          label: "Selected",
          props:
            id === "button"
              ? { selected: true }
              : id === "toggle"
                ? { pressed: true }
                : { checked: true },
        },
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
      values: [
        { label: "Primary", props: { emphasis: "primary" } },
        { label: "Compact", props: { size: "sm", spark: true } },
      ],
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
        { label: "Interactive", props: {} },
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
  const documentedRows = (documentedPropsByComponent[id] ?? [])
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
    }));
  rows.push(...documentedRows);
  return rows;
}
