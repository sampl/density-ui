import { useState } from "react";
import {
  Alert,
  Button,
  ChatMessage,
  Indicator,
  Input,
  PreviewCard,
  Skeleton,
  Text,
  Toast,
  View,
  Window,
  Zoom,
} from "density-ui/react";
import ChatMessageAnimateExample from "../../../www/src/components/examples/components/chat-message/ChatMessageAnimateExample";
import MapCompassRotateExample from "../../../www/src/components/examples/components/map-compass/MapCompassRotateExample";
import StatAnimateExample from "../../../www/src/components/examples/components/stat/StatAnimateExample";
import TextAnimateExample from "../../../www/src/components/examples/components/text/TextAnimateExample";
import type { ComponentPreviewVariantRow } from "./componentPreviewVariants";
import { Search } from "./Search";

const formExamples: Record<
  string,
  { label: string; hint: string; error: string }
> = {
  checkbox: {
    label: "Terms of use",
    hint: "Review the terms before continuing.",
    error: "Accept the terms to continue.",
  },
  "checkbox-cards": {
    label: "Notification channels",
    hint: "Choose all the channels you want to use.",
    error: "Choose at least one notification channel.",
  },
  "checkbox-group": {
    label: "Notification channels",
    hint: "Choose all the channels you want to use.",
    error: "Choose at least one notification channel.",
  },
  combobox: {
    label: "Workspace",
    hint: "Type to filter workspaces.",
    error: "Choose a workspace from the results.",
  },
  field: {
    label: "Project name",
    hint: "Use a short, recognizable name.",
    error: "A project with this name already exists.",
  },
  input: {
    label: "Project name",
    hint: "Use a short, recognizable name.",
    error: "A project with this name already exists.",
  },
  "date-picker": {
    label: "Delivery date",
    hint: "Choose a calendar date.",
    error: "Choose a date in November.",
  },
  "time-picker": {
    label: "Start time",
    hint: "Choose a local time.",
    error: "Choose a time during office hours.",
  },
  "color-picker": {
    label: "Brand color",
    hint: "Choose a swatch or enter a hex color.",
    error: "Enter a valid hex color.",
  },
  "number-input": {
    label: "Width",
    hint: "Enter a width in pixels.",
    error: "Enter a width between 0 and 100 pixels.",
  },
  "radio-cards": {
    label: "Delivery schedule",
    hint: "Choose when to receive updates.",
    error: "Choose a delivery schedule.",
  },
  "radio-group": {
    label: "Delivery schedule",
    hint: "Choose when to receive updates.",
    error: "Choose a delivery schedule.",
  },
  select: {
    label: "Workspace",
    hint: "Choose the workspace to open.",
    error: "Choose a workspace to continue.",
  },
  slider: {
    label: "Volume",
    hint: "Drag the handle to adjust the volume.",
    error: "Choose a value at or below 40%.",
  },
  switch: {
    label: "Notifications",
    hint: "Allow notifications for new messages.",
    error: "Enable notifications to receive updates.",
  },
  textarea: {
    label: "Project notes",
    hint: "Include details your team should know.",
    error: "Notes must be 200 characters or fewer.",
  },
};

const chartsWithCaptions = new Set([
  "area-chart",
  "bar-chart",
  "heatmap",
  "histogram",
  "line-chart",
  "pie-chart",
  "scatter-plot",
]);

function example(
  label: string,
  props: Record<string, unknown>,
): ComponentPreviewVariantRow {
  return { label, values: [{ label, props }] };
}

function interactiveExample(
  label: string,
  content: React.ReactNode,
  demonstrates: readonly string[],
): ComponentPreviewVariantRow {
  return { label, values: [], content, demonstrates };
}

function InputBorderComparison() {
  const [values, setValues] = useState<Record<string, string>>({});
  const cases = [
    { label: "Filled", appearance: "filled" },
    { label: "Outline", appearance: "outline" },
    { label: "Ghost", appearance: "ghost" },
    { label: "With add-on", appearance: "outline", framed: true },
    { label: "Invalid", appearance: "outline", invalid: true },
    {
      label: "Invalid with add-on",
      appearance: "outline",
      framed: true,
      invalid: true,
    },
  ] as const;

  return (
    <View gap="md" style={{ width: "24rem", maxWidth: "100%" }}>
      {cases.map((example) => {
        const framed = "framed" in example && example.framed;
        const invalid = "invalid" in example && example.invalid;
        return (
          <View gap="xs" key={example.label}>
            <Text size="xs" emphasis="tertiary">
              {example.label}
            </Text>
            <View
              role="group"
              aria-label={`${example.label} border comparison`}
              orientation="horizontal"
              align="start"
              gap="sm"
            >
              <View flex="fill" width="auto">
                <Input
                  aria-label={`${example.label} search`}
                  appearance={example.appearance}
                  emphasis="secondary"
                  errorMessage={invalid ? "Enter a valid search" : undefined}
                  value={values[example.label] ?? ""}
                  onChange={(event) => {
                    const value = event.currentTarget.value;
                    setValues((current) => ({
                      ...current,
                      [example.label]: value,
                    }));
                  }}
                  placeholder="Search..."
                  {...(framed ? { childrenStart: <Search /> } : {})}
                />
              </View>
              <View flex="fixed" width="auto">
                <Button appearance={example.appearance} emphasis="secondary">
                  Search
                </Button>
              </View>
            </View>
          </View>
        );
      })}
    </View>
  );
}

function DismissalExample({
  kind,
}: {
  kind: "alert" | "toast" | "preview-card";
}) {
  const [open, setOpen] = useState(true);
  if (!open)
    return <Button onClick={() => setOpen(true)}>Restore example</Button>;

  if (kind === "alert")
    return (
      <Alert
        dismissable
        open={open}
        onOpenChange={setOpen}
        title={<>Your session expires soon.</>}
      />
    );
  if (kind === "toast")
    return (
      <Toast
        dismissable
        open={open}
        onOpenChange={setOpen}
        title="Changes saved"
      />
    );
  return (
    <PreviewCard
      dismissable
      onDismiss={() => setOpen(false)}
      trigger={<Button>Preview project</Button>}
      title="Aster Studio"
      subtitle="Updated just now"
    >
      Review the latest project activity.
    </PreviewCard>
  );
}

function WindowControlsExample({ os }: { os: "mac" | "windows" }) {
  const [closed, setClosed] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);
  if (closed || minimized)
    return (
      <Button
        onClick={() => {
          setClosed(false);
          setMinimized(false);
        }}
      >
        {closed ? "Reopen workspace" : "Restore workspace"}
      </Button>
    );

  return (
    <Window
      closeLabel="Close workspace"
      header={<Text>Project workspace</Text>}
      maximizeLabel="Maximize workspace"
      maximized={maximized}
      minimizeLabel="Minimize workspace"
      onClose={() => setClosed(true)}
      onMaximize={() => setMaximized(!maximized)}
      onMinimize={() => setMinimized(true)}
      onZoom={() => setMaximized(!maximized)}
      osControls={os}
      restoreLabel="Restore workspace"
      zoomLabel="Zoom workspace"
      style={{ width: maximized ? "26rem" : "18rem", maxWidth: "100%" }}
    >
      <Skeleton style={{ height: "4rem" }} />
    </Window>
  );
}

function ZoomLabelsExample() {
  const [zoom, setZoom] = useState(100);

  return (
    <View align="center" orientation="horizontal" padding="none">
      <Zoom
        zoomInLabel="Magnify map"
        zoomOutLabel="Shrink map"
        zoomInDisabled={zoom === 150}
        zoomOutDisabled={zoom === 50}
        onZoomIn={() => setZoom(zoom + 25)}
        onZoomOut={() => setZoom(zoom - 25)}
      />
      <Text>{zoom}%</Text>
    </View>
  );
}

function MessageActionsExample() {
  const [saved, setSaved] = useState(false);

  return (
    <ChatMessage
      actions={
        <Button
          aria-pressed={saved}
          size="xs"
          onClick={() => setSaved((current) => !current)}
        >
          Save message
        </Button>
      }
      author="agent"
      time="10:42 AM"
    >
      The project brief is ready to review.
    </ChatMessage>
  );
}

export function getComponentPreviewScenarios(
  id: string,
): ComponentPreviewVariantRow[] {
  const rows: ComponentPreviewVariantRow[] = [];
  if (id === "input")
    rows.push(
      interactiveExample("Border and focus", <InputBorderComparison />, []),
    );
  const form = formExamples[id];
  if (form)
    rows.push({
      label: "Field messages",
      values: [
        {
          label: "Hint",
          props: { label: form.label, hint: form.hint },
        },
        {
          label: "Validation error",
          props: { label: form.label, errorMessage: form.error },
        },
      ],
    });
  if (chartsWithCaptions.has(id))
    rows.push(
      example("Chart caption", {
        subtitle: "Latest reported values",
        childrenStart: <Indicator color="success" />,
        childrenEnd: <Text size="xs">Updated today</Text>,
      }),
    );

  switch (id) {
    case "alert":
    case "toast":
    case "preview-card":
      rows.push(
        interactiveExample(
          "Controlled dismissal",
          <DismissalExample kind={id} />,
          id === "preview-card" ? ["onDismiss", "subtitle"] : ["onOpenChange"],
        ),
      );
      break;
    case "alert-dialog":
    case "dialog":
    case "drawer":
      rows.push(
        example("Header and close label", {
          actions: undefined,
          childrenStart: <Indicator color="warning" />,
          childrenEnd: <Text size="xs">Draft</Text>,
          closeLabel: "Close project details",
        }),
      );
      break;
    case "avatar":
      rows.push(
        example("Delayed fallback", {
          delay: 250,
          fallback: "AS",
          src: "data:image/png,unavailable",
        }),
      );
      break;
    case "chat-input":
      rows.push(
        example("Footer options and trailing content", {
          optionsContent: <Text size="xs">Plain text</Text>,
          childrenEnd: <Text size="xs">Draft</Text>,
        }),
      );
      break;
    case "chat-message":
      rows.push(
        interactiveExample("Message actions", <MessageActionsExample />, [
          "actions",
        ]),
        interactiveExample("Replay animation", <ChatMessageAnimateExample />, [
          "animationKey",
        ]),
      );
      break;
    case "checkbox-group":
      rows.push(
        example("Shared checkbox props", { checkboxProps: { size: "lg" } }),
      );
      break;
    case "combobox":
      rows.push(
        example("No matches", {
          items: [],
          value: null,
          emptyLabel: "No workspaces match your search.",
        }),
      );
      break;
    case "content":
      rows.push(example("Article element", { as: "article" }));
      break;
    case "empty-state":
      rows.push(
        example("Description", {
          description: "Invite a teammate by email to get started.",
        }),
      );
      break;
    case "error-state":
      rows.push(
        example("Description", {
          description: "Check your connection and try again.",
        }),
      );
      break;
    case "heatmap":
      rows.push(example("Color scale maximum", { maxValue: 30 }));
      break;
    case "map-compass":
      rows.push(
        interactiveExample("Drag to rotate", <MapCompassRotateExample />, [
          "onRotate",
        ]),
      );
      break;
    case "map-marker":
      rows.push({
        label: "Marker details",
        values: [
          { label: "Tooltip", props: { tooltip: "Train station" } },
          {
            label: "Popover",
            props: { popover: "Trains depart every 15 minutes." },
          },
        ],
      });
      break;
    case "meter-linear":
    case "meter-radial":
      rows.push(
        example("Temperature range", {
          label: "Temperature",
          min: -20,
          max: 40,
          value: 18,
          valueText: "18 °C",
          showValue: true,
        }),
      );
      break;
    case "date-picker":
    case "time-picker":
    case "color-picker":
      rows.push({
        label: "Editable selection",
        values: [
          {
            label: "With add-ons",
            props: {
              childrenStart: "Value",
              childrenEnd: id === "color-picker" ? "Hex" : "Local",
            },
          },
        ],
        demonstrates: ["value", "onValueChange"],
      });
      break;
    case "number-input":
      rows.push({
        label: "Editable measurement",
        values: [
          {
            label: "Pixel width",
            props: { childrenStart: "W", childrenEnd: "px" },
          },
        ],
        demonstrates: ["value", "onValueChange"],
      });
      break;
    case "popover":
      rows.push(
        example("Header and close label", {
          subtitle: "Updated just now",
          closeLabel: "Close project details",
        }),
      );
      break;
    case "progress":
      rows.push(example("Task label", { label: "Uploading files" }));
      break;
    case "select":
      rows.push(
        example("Empty selection", {
          label: "Workspace",
          value: null,
          placeholder: "Choose a workspace",
          icon: <Indicator />,
        }),
      );
      break;
    case "slider":
      rows.push(example("Value label", { valueLabel: "45%" }));
      break;
    case "stat":
      rows.push(
        interactiveExample("Replay animation", <StatAnimateExample />, [
          "animationKey",
        ]),
      );
      break;
    case "text":
      rows.push(
        example("Paragraph element", {
          as: "p",
          children: "This text renders as a paragraph.",
        }),
        interactiveExample("Replay animation", <TextAnimateExample />, [
          "animationKey",
        ]),
      );
      break;
    case "view": {
      const gridItems = [
        "Plan",
        "Design",
        "Build",
        "Review",
        "Test",
        "Ship",
      ].map((label) => (
        <View padding="md" key={label} depth={-1}>
          <Text>{label}</Text>
        </View>
      ));
      const gridFrame = {
        layout: "grid",
        border: "border",
        style: { maxWidth: "26rem" },
      };
      const mixedGridFrame = {
        ...gridFrame,
        columns: 2,
        rows: ["fill", "fill"],
        style: { ...gridFrame.style, height: "7rem" },
        children: gridItems.slice(0, 4),
      };
      const sizingFrame = {
        align: "start",
        border: "border",
        style: { maxWidth: "20rem" },
      };

      rows.push(
        {
          label: "Equal-width columns",
          values: [2, 3].map((columns) => ({
            label: `columns={${columns}}`,
            props: { ...gridFrame, columns, children: gridItems },
          })),
        },
        {
          label: "Mixed grid tracks",
          values: [
            { label: "Equal tracks", props: mixedGridFrame },
            {
              label: 'columns={["auto", "fill"]}',
              props: { ...mixedGridFrame, columns: ["auto", "fill"] },
            },
            {
              label: 'rows={["auto", "fill"]}',
              props: { ...mixedGridFrame, rows: ["auto", "fill"] },
            },
          ],
        },
        {
          label: "Content width",
          values: [undefined, "auto" as const].map((width) => ({
            label: width ? 'width="auto"' : "Default width",
            props: {
              ...sizingFrame,
              children: (
                <View padding="md" width={width} depth={-1}>
                  <Text>Project summary</Text>
                </View>
              ),
            },
          })),
          demonstrates: ["width"],
        },
        {
          label: "Full height",
          values: [undefined, "full" as const].map((height) => ({
            label: height ? 'height="full"' : "Default height",
            props: {
              ...sizingFrame,
              style: { ...sizingFrame.style, height: "6rem" },
              children: (
                <View padding="md" height={height} depth={-1}>
                  <Text>Project summary</Text>
                </View>
              ),
            },
          })),
          demonstrates: ["height"],
        },
        {
          label: "Custom state content",
          values: [
            {
              label: "Loading",
              props: { loading: true, loadingLabel: "Loading projects" },
            },
            {
              label: "Empty",
              props: { empty: true, emptyState: { title: "No projects" } },
            },
            {
              label: "Error",
              props: { error: { title: "Could not load projects" } },
            },
          ],
        },
      );
      break;
    }
    case "window":
      rows.push(
        interactiveExample(
          "Interactive window controls",
          <View align="start" gap="sm" padding="none">
            <WindowControlsExample os="mac" />
            <WindowControlsExample os="windows" />
          </View>,
          [
            "closeLabel",
            "maximizeLabel",
            "minimizeLabel",
            "onClose",
            "onMaximize",
            "onMinimize",
            "onZoom",
            "restoreLabel",
            "zoomLabel",
          ],
        ),
      );
      break;
    case "zoom":
      rows.push(
        interactiveExample(
          "Zoom level and control labels",
          <ZoomLabelsExample />,
          ["onZoomIn", "onZoomOut", "zoomInLabel", "zoomOutLabel"],
        ),
      );
      break;
  }

  return rows;
}
