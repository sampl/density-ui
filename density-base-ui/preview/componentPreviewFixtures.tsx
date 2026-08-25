import * as React from "react";
import {
  Button,
  Command,
  Input,
  Skeleton,
  Toggle,
  View,
} from "density-base-ui";

/** Representative content and controlled callbacks required to render a component. */
export function getComponentPreviewProps(id: string): Record<string, unknown> {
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
    case "drawer":
      return {
        trigger: button,
        title: "Dialog title",
        subtitle: "Representative overlay",
        actions: [{ label: "Save" }],
        children: "Dialog content",
      };
    case "dialog":
      return {
        trigger: button,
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
    case "radio-group":
      return {
        "aria-label": "Options",
        items: [
          { value: "first", label: "First" },
          { value: "second", label: "Second" },
          { value: "disabled", label: "Disabled", disabled: true },
        ],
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
        items: [
          { value: "first", label: "First" },
          { value: "second", label: "Second" },
          { value: "disabled", label: "Disabled", disabled: true },
        ],
        value: ["first"],
        onValueChange: onChange,
      };
    case "combobox":
      return {
        items: [
          { value: "first", label: "First" },
          { value: "second", label: "Second" },
          { value: "disabled", label: "Disabled", disabled: true },
        ],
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
    case "stat":
      return { label: "Requests", value: "128", unit: "requests" };
    case "spinner":
      return { label: "Loading results" };
    case "select":
      return {
        items: [
          { value: "first", label: "First" },
          { value: "second", label: "Second" },
          { value: "disabled", label: "Disabled", disabled: true },
        ],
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
      return { defaultValue: "Representative text", "aria-label": "Notes" };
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
        childrenStart: (
          <>
            <Skeleton style={{ width: "var(--dn-size-current-height)" }} />
            <Skeleton style={{ width: "var(--dn-size-current-height)" }} />
          </>
        ),
        childrenMiddle: (
          <Skeleton
            style={{ width: "calc(var(--dn-size-current-height) * 5)" }}
          />
        ),
        childrenEnd: (
          <>
            <Skeleton style={{ width: "var(--dn-size-current-height)" }} />
            <Skeleton style={{ width: "var(--dn-size-current-height)" }} />
          </>
        ),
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
    case "dot":
      return {};
    case "panel":
    case "view":
    case "window":
      return { children: <Skeleton /> };
    default:
      return {
        children:
          id === "heading" ? "Component heading" : "Representative content",
      };
  }
}

export function CommandPreviewFixture() {
  const [open, setOpen] = React.useState(false);
  const [inputValue, setInputValue] = React.useState("");
  return (
    <CommandFixture
      open={open}
      inputValue={inputValue}
      onOpenChange={setOpen}
      onInputValueChange={setInputValue}
    />
  );
}

function CommandFixture({
  open,
  inputValue,
  onOpenChange,
  onInputValueChange,
}: {
  open: boolean;
  inputValue: string;
  onOpenChange: (open: boolean) => void;
  onInputValueChange: (value: string) => void;
}) {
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
      onInputValueChange={onInputValueChange}
      onOpenChange={onOpenChange}
      open={open}
      trigger={<Button>Open</Button>}
    />
  );
}
