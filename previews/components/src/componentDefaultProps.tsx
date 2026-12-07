import {
  Button,
  CanvasOverlay,
  Input,
  Select,
  Skeleton,
  View,
} from "density-ui/react";
import { useId, useState } from "react";
import cameraStill from "../../../www/src/components/examples/components/camera-preview/camera-still.svg";
import {
  activityCells,
  sparkActivityCells,
} from "../../../www/src/components/examples/components/heatmap/HeatmapExample";

export const cameraPreviewDefaultProps = {
  image: <img src={cameraStill} alt="Mountains beside a lake" />,
  title: "Trail camera",
  subtitle: "Archive still",
  style: { width: 240, maxWidth: "100%" },
};

export const selectionItems = [
  { value: "first", title: "First" },
  { value: "second", title: "Second" },
  { value: "disabled", title: "Disabled", disabled: true },
];

const scrollAreaActivity = [
  "Project brief shared with the team",
  "Design review scheduled for tomorrow",
  "Preview build finished successfully",
  "Release notes are ready for review",
  "Customer feedback added to the backlog",
  "Next milestone is ready to plan",
  "Workspace permissions updated",
  "Prototype feedback reviewed",
  "Documentation changes published",
  "Deployment checks completed",
  "Shared assets updated",
  "Sprint planning starts Monday",
];

const chatModels = [
  { value: "balanced", title: "Balanced" },
  { value: "fast", title: "Fast" },
  { value: "reasoning", title: "Reasoning" },
];

function ChatModelPicker() {
  const labelId = useId();
  const [value, setValue] = useState<unknown>("fast");

  return (
    <>
      <span hidden id={labelId}>
        Model
      </span>
      <Select
        aria-labelledby={labelId}
        appearance="ghost"
        emphasis="tertiary"
        items={chatModels}
        value={value}
        onValueChange={setValue}
      />
    </>
  );
}

export function getOverlayPreviewTrigger(id: string, disabled = false) {
  if (
    [
      "dialog",
      "drawer",
      "dropdown-menu",
      "popover",
      "preview-card",
      "tooltip",
    ].includes(id)
  ) {
    return <Button disabled={disabled}>Open</Button>;
  }

  return (
    <button disabled={disabled} type="button">
      Open
    </button>
  );
}

/** Representative props required to render a component. */
export default function getComponentDefaultProps(
  id: string,
  variantProps: Record<string, unknown> = {},
): Record<string, unknown> {
  const onChange = () => {};
  switch (id) {
    case "info-hover":
      return variantProps.popover !== undefined
        ? {}
        : { tooltip: "More about this setting" };
    case "keyboard-shortcut":
      return { keys: ["mod", "K"] };
    case "ruler":
      return { length: 240, unitsPerPixel: 1 };
    case "marquee":
      return {
        children: ["ASTER +1.4%", "NORTH -0.6%", "HELIO +2.1%"].map((item) => (
          <span key={item}>{item}</span>
        )),
        style: { width: 280, maxWidth: "100%" },
        "aria-label": "Sample stock ticker",
      };
    case "camera-preview":
      return cameraPreviewDefaultProps;
    case "canvas":
      return {
        overlays: (
          <CanvasOverlay position="top-left" padding="md">
            <Skeleton style={{ width: 72 }} />
          </CanvasOverlay>
        ),
        style: {
          width: 240,
          height: 140,
        },
      };
    case "canvas-overlay":
      return { children: <Skeleton style={{ width: 72 }} /> };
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
        value: ["one"],
      };
    case "alert-dialog":
    case "drawer":
    case "dialog":
      return {
        trigger: getOverlayPreviewTrigger(id),
        title: "Dialog title",
        subtitle: "Representative overlay",
        actions: [{ label: "Save" }],
        children: <Skeleton />,
      };
    case "area-chart":
    case "line-chart":
    case "scatter-plot":
      return {
        "aria-label": "Weekly activity",
        data: [
          { x: "Mon", y: 12 },
          { x: "Tue", y: 18 },
          { x: "Wed", y: 15 },
        ],
        height: 160,
        title: "Activity",
      };
    case "bar-chart":
      return {
        "aria-label": "Weekly activity",
        data: [
          { label: "Alpha", value: 24 },
          { label: "Beta", value: 16 },
          { label: "Gamma", value: 9 },
        ],
        height: 160,
        title: "Activity",
      };
    case "heatmap":
      return {
        "aria-label": "Study activity over fourteen weeks",
        data: variantProps.spark === true ? sparkActivityCells : activityCells,
        height: 144,
        title: "Study activity",
      };
    case "histogram":
      return {
        "aria-label": "Distribution",
        data: [
          { x: "Mon", y: 12 },
          { x: "Tue", y: 18 },
          { x: "Wed", y: 15 },
        ].map((point) => point.y),
        height: 160,
        title: "Distribution",
      };
    case "pie-chart":
      return {
        "aria-label": "Share",
        data: [
          { label: "Alpha", value: 24 },
          { label: "Beta", value: 16 },
          { label: "Gamma", value: 9 },
        ],
        height: 160,
        title: "Share",
      };
    case "radio-cards":
      return {
        "aria-label": "Options",
        items: selectionItems,
        value: "first",
        onValueChange: onChange,
      };
    case "radio-group":
      return {
        "aria-label": "Options",
        items: selectionItems,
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
    case "badge":
      return { children: "Badge" };
    case "button":
      return { children: "Button" };
    case "chat-input":
      return {
        "aria-label": "Message",
        placeholder: "Write a message",
        childrenStart: <ChatModelPicker />,
      };
    case "chat-message":
      return {
        author: "agent",
        children: "A representative message",
        time: "10:42 AM",
      };
    case "checkbox":
      return { checked: true, onCheckedChange: onChange, title: "Enabled" };
    case "checkbox-cards":
      return {
        "aria-label": "Options",
        items: selectionItems,
        value: ["first"],
        onValueChange: onChange,
      };
    case "checkbox-group":
      return {
        "aria-label": "Options",
        items: selectionItems,
        value: ["first"],
        onValueChange: onChange,
      };
    case "combobox":
      return {
        items: selectionItems,
        value: selectionItems[0],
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
    case "dropdown-menu":
      return {
        trigger: getOverlayPreviewTrigger(id),
        items: [
          { id: "rename", title: "Rename" },
          {
            type: "link",
            id: "docs",
            title: "Documentation",
            href: "#dropdown-menu",
          },
          {
            type: "submenu",
            id: "share",
            title: "Share",
            items: [{ id: "copy", title: "Copy link" }],
          },
          { type: "separator", id: "separator" },
          { id: "archive", title: "Archive", disabled: true },
          { type: "separator", id: "destructive" },
          { id: "delete", title: "Delete", color: "destructive" },
        ],
      };
    case "context-menu":
      return {
        trigger: getOverlayPreviewTrigger(id),
        items: [{ id: "rename", title: "Rename" }],
      };
    case "field":
      return {
        label: "Field label",
        hint: "Helpful hint",
        children: <Input value="Value" />,
      };
    case "form-actions":
      return {
        style: { width: "20rem", maxWidth: "100%" },
        children: (
          <>
            <Button emphasis="secondary">Cancel</Button>
            <Button emphasis="primary">Save</Button>
          </>
        ),
      };
    case "alert":
      return { title: "Your session expires soon." };
    case "heading":
      return {
        title: "Component heading",
        subtitle: "Supporting section details",
      };
    case "input":
      if (variantProps.fieldOrientation)
        return { value: "Value", label: "Project name", readOnly: true };
      return { value: "Value", "aria-label": "Input" };
    case "date-picker":
    case "time-picker":
    case "color-picker": {
      const label =
        id === "date-picker"
          ? "Delivery date"
          : id === "time-picker"
            ? "Start time"
            : "Brand color";
      return variantProps.fieldOrientation
        ? { label }
        : { "aria-label": label };
    }
    case "number-input":
      return {
        min: 0,
        max: 100,
        step: 0.5,
        ...(variantProps.fieldOrientation
          ? { label: "Width in pixels" }
          : { "aria-label": "Width in pixels" }),
      };
    case "list":
      return {
        "aria-label": "Project files",
        items: [
          { id: "brief", kind: "action", title: "Project brief" },
          {
            id: "archive",
            kind: "action",
            title: "Archived notes",
            disabled: true,
          },
          {
            id: "spec",
            kind: "action",
            title: "Design specification",
            subtitle: "Last edited today",
          },
        ],
      };
    case "navigation":
      return {
        items: [
          { id: "one", label: "Projects" },
          { id: "two", label: "Activity" },
        ],
        activeId: "one",
        onActiveIdChange: onChange,
      };
    case "pagination":
      return { page: 2, totalPages: 5, onPageChange: onChange };
    case "popover":
    case "preview-card":
      return {
        trigger: getOverlayPreviewTrigger(id),
        title: "Preview",
        children: "Representative overlay content",
      };
    case "progress":
      return { value: 60, "aria-label": "Progress" };
    case "meter-linear":
    case "meter-radial":
      return {
        ...(variantProps.items ? {} : { value: 60 }),
        "aria-label": "Storage used",
        ...(id === "meter-linear"
          ? {
              style:
                variantProps.orientation === "vertical"
                  ? { height: 180 }
                  : { width: 240 },
            }
          : variantProps.showValue ||
              variantProps.label ||
              variantProps.children
            ? { style: { width: 120 } }
            : {}),
      };
    case "scroll-area":
      return {
        children: (
          <View
            gap="sm"
            padding="md"
            style={{
              minWidth:
                variantProps.orientation === "horizontal" ||
                variantProps.orientation === "both"
                  ? "28rem"
                  : undefined,
            }}
          >
            <strong>Recent activity</strong>
            {(variantProps.orientation === "horizontal"
              ? scrollAreaActivity.slice(0, 6)
              : scrollAreaActivity
            ).map((activity) => (
              <span key={activity}>{activity}</span>
            ))}
          </View>
        ),
        scrollbarVisibility: "always",
        style: { height: "12rem", width: "18rem", maxWidth: "100%" },
      };
    case "skeleton":
      return {};
    case "stat":
      return { label: "Speed", value: 100, unit: "mph" };
    case "spinner":
      return {};
    case "select":
      return {
        items: selectionItems,
        value: "first",
        onValueChange: onChange,
      };
    case "slider":
      return {
        value: 45,
        onValueChange: onChange,
        "aria-label": "Value",
        showValue: true,
      };
    case "switch":
      return {
        checked: true,
        onCheckedChange: onChange,
        "aria-label": "Enabled",
      };
    case "data-table":
      return {
        rows: [
          {
            id: "ada",
            name: "Ada Lovelace",
            department: "Engineering",
            location: "London",
            apps: 12,
            status: "Active",
          },
          {
            id: "grace",
            name: "Grace Hopper",
            department: "Platform",
            location: "New York",
            apps: 8,
            status: "Pending",
          },
          {
            id: "katherine",
            name: "Katherine Johnson",
            department: "Data science",
            location: "Washington, DC",
            apps: 16,
            status: "Active",
          },
          {
            id: "margaret",
            name: "Margaret Hamilton",
            department: "Engineering",
            location: "Boston",
            apps: 6,
            status: "Active",
          },
        ],
        columns: [
          {
            id: "name",
            header: "Name",
            accessor: (row: { name: string }) => row.name,
          },
          {
            id: "department",
            header: "Department",
            accessor: (row: { department: string }) => row.department,
          },
          {
            id: "location",
            header: "Location",
            accessor: (row: { location: string }) => row.location,
          },
          {
            id: "apps",
            header: "Apps",
            accessor: (row: { apps: number }) => row.apps,
          },
          {
            id: "status",
            header: "Status",
            accessor: (row: { status: string }) => row.status,
          },
        ],
        getRowId: (row: { id: string }) => row.id,
        style: { height: 280, width: "100%" },
      };
    case "empty-state":
      return {
        title: "No employees",
        subtitle: "Employees appear here when you invite them.",
      };
    case "error-state":
      return {
        title: "Unable to load employees",
        subtitle: "Try again to load your employee directory.",
      };
    case "table":
      return {
        columns: [
          { key: "name", header: "Name" },
          { key: "value", header: "Value" },
          { key: "status", header: "Status" },
        ],
        rows: [
          {
            name: "Alpha",
            value: "24",
            status: "Active",
          },
          { name: "Beta", value: "16", status: "Draft" },
          { name: "Gamma", value: "32", status: "Active" },
          { name: "Delta", value: "8", status: "Archived" },
        ],
      };
    case "tabs":
      return {
        items: [
          { id: "one", label: "Files" },
          { id: "two", label: "Activity" },
        ],
        value: "one",
        onValueChange: onChange,
      };
    case "textarea":
      return { "aria-label": "Notes" };
    case "timeline":
      return {
        "aria-label": "Activity",
        items: [
          { id: "created", title: "Created", meta: "9:41 AM" },
          { id: "reviewed", title: "Reviewed", meta: "10:16 AM" },
          { id: "published", title: "Published", meta: "10:42 AM" },
        ],
      };
    case "toast":
      return { title: "Saved", subtitle: "Changes are live" };
    case "toggle":
      return { pressed: true, onPressedChange: onChange, children: "Selected" };
    case "toggle-group":
      return {
        items: [
          { value: "day", label: "Day" },
          { value: "week", label: "Week" },
        ],
        value: ["day"],
        onValueChange: onChange,
      };
    case "tooltip":
      return {
        trigger: getOverlayPreviewTrigger(id),
        content: "Helpful tooltip",
      };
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
    case "indicator":
      return {};
    case "map-compass":
      return { angle: 45, label: "Map bearing" };
    case "map-location-dot":
      return { label: "Current location" };
    case "map-marker":
      return {
        label: "Station",
        style: { margin: "0.75rem 6rem 0.75rem 0.5rem" },
      };
    case "map-scale":
      return { metersPerPixel: 2 };
    case "legend":
      return {
        items: [
          { color: "success", title: "Revenue", subtitle: "$120k" },
          { color: "warning", title: "Cost", subtitle: "$88k" },
        ],
      };
    case "avatar":
      return { alt: "Sam", fallback: "S" };
    case "view":
      if (
        [
          "scroll",
          "scrollAnchor",
          "scrollbarVisibility",
          "showReturnToBottom",
        ].some((prop) => Object.hasOwn(variantProps, prop))
      ) {
        return {
          border: "border",
          scroll: true,
          scrollAnchor: "bottom",
          style: { height: "10rem", overflow: "hidden" },
          children: (
            <View gap="sm" padding="none">
              {scrollAreaActivity.map((activity) => (
                <span key={activity}>{activity}</span>
              ))}
            </View>
          ),
        };
      }
      return { children: <Skeleton /> };
    case "window":
      return { children: <Skeleton /> };
    default:
      return {
        children: "Representative content",
      };
  }
}
