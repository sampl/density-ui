import * as React from "react";
import {
  Button,
  CameraPreview,
  type CameraPreviewProps,
  Canvas,
  CheckboxCards,
  Command,
  type CommandProps,
  Input,
  Text,
  Textarea,
  type TextareaProps,
  Tabs,
  type TabsProps,
  NumberInput,
  DatePicker,
  TimePicker,
  ColorPicker,
  RadioCards,
  type CheckboxCardsProps,
  type RadioCardsProps,
  Separator,
  Skeleton,
  View,
  Zoom,
  type NumberInputProps,
  type DatePickerProps,
} from "density-ui/react";
import getComponentDefaultProps, {
  cameraPreviewDefaultProps,
  selectionItems,
} from "./componentDefaultProps";
import { componentPreviewRegistry } from "./componentPreviewRegistry";
import { getComponentPreviewVariantRows } from "./componentPreviewVariants";
import { ViewPreviewFixture } from "./ViewPreviewFixture";
import "./ComponentPreview.css";

const wideComponentIds = new Set([
  "data-table",
  "empty-state",
  "error-state",
  "field",
  "checkbox-cards",
  "radio-cards",
  "area-chart",
  "bar-chart",
  "heatmap",
  "histogram",
  "line-chart",
  "pie-chart",
  "scatter-plot",
  "view",
]);

const fadePreviewStyle: React.CSSProperties = {
  background: "var(--dn-color-depth--1)",
  minHeight: "8rem",
  minWidth: "16rem",
  overflow: "hidden",
  position: "relative",
  width: "16rem",
};

/** Renders one gallery route using its registered component, fixtures, and variants. */
export function ComponentPreview({ id }: { id: string }) {
  const Component = componentPreviewRegistry[id];
  if (!Component) return <p>Demo registration is missing.</p>;
  const hasWideInstances = wideComponentIds.has(id);
  const hasFadeInstances = id === "fade";
  const hasScrollAreaInstances = id === "scroll-area";
  const variants = getComponentPreviewVariantRows(id);

  return (
    <View gap="lg" padding="none">
      {variants.map((variant, index) => {
        const isButtonColorMatrix =
          id === "button" && variant.label === "color";
        const hasLeadingIconInstances = variant.label === "Leading icon";
        const isHoverVisibility = variant.label === "hoverVisibility";
        const hasFramedTextInstances =
          id === "number-input" ||
          ["date-picker", "time-picker", "color-picker"].includes(id) ||
          (id === "input" && variant.label === "Add-ons");
        const instanceWidth =
          variant.label === "subtitle"
            ? hasWideInstances
              ? "32rem"
              : "18rem"
            : hasLeadingIconInstances
              ? "24rem"
              : hasScrollAreaInstances
                ? "18rem"
                : id === "window"
                  ? "24rem"
                  : id === "form-actions"
                    ? "20rem"
                    : hasFramedTextInstances || id === "slider"
                      ? "12rem"
                      : undefined;
        const isChoiceCardPreview =
          id === "checkbox-cards" || id === "radio-cards";

        return (
          <View
            aria-label={variant.label}
            className="gallery-variant"
            data-gallery-variant=""
            gap="sm"
            key={variant.label}
            padding="none"
          >
            {index > 0 ? <Separator /> : null}
            <Text
              className="gallery-variant-name"
              title
              size="sm"
              style={{ fontFamily: "var(--dn-font-family-mono)" }}
            >
              {variant.label}
              {isHoverVisibility && (
                <Text
                  as="span"
                  size="xs"
                  emphasis="tertiary"
                  style={{
                    display: "block",
                    fontFamily: "var(--dn-font-family)",
                  }}
                >
                  Hover or focus the examples.
                </Text>
              )}
            </Text>
            <View
              align="start"
              aria-label={isHoverVisibility ? "Visibility examples" : undefined}
              className={
                id === "view" && isHoverVisibility
                  ? "gallery-variant-values gallery-view-reveal"
                  : "gallery-variant-values"
              }
              data-dn-reveal={isHoverVisibility ? "" : undefined}
              gap="lg"
              layout={isButtonColorMatrix ? "grid" : "flex"}
              orientation={isButtonColorMatrix ? undefined : "horizontal"}
              padding="none"
              role={isHoverVisibility ? "group" : undefined}
              style={
                isButtonColorMatrix
                  ? { gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }
                  : undefined
              }
              tabIndex={isHoverVisibility ? 0 : undefined}
              wrap={!isButtonColorMatrix}
            >
              {variant.content && (
                <div style={{ minWidth: 0 }}>{variant.content}</div>
              )}
              {variant.values.map((value) => (
                <View
                  gap="xs"
                  key={value.label}
                  padding="none"
                  style={
                    ["date-picker", "time-picker", "color-picker"].includes(
                      id,
                    ) && value.props.fieldOrientation === "horizontal"
                      ? { minWidth: 0, width: "min(100%, 22rem)" }
                      : instanceWidth
                        ? { minWidth: 0, width: `min(100%, ${instanceWidth})` }
                        : hasFadeInstances
                          ? fadePreviewStyle
                          : hasWideInstances
                            ? { flex: "1 1 100%", minWidth: 0 }
                            : isButtonColorMatrix
                              ? { minWidth: 0, width: "auto" }
                              : { minWidth: "max-content", width: "auto" }
                  }
                >
                  <Text
                    size="xs"
                    emphasis="tertiary"
                    style={{ fontFamily: "var(--dn-font-family-mono)" }}
                  >
                    {value.label}
                    {value.isDefault ? "*" : ""}
                  </Text>
                  {id === "command" ? (
                    <CommandPreviewFixture {...value.props} />
                  ) : id === "camera-preview" ? (
                    <CameraPreviewFixture {...value.props} />
                  ) : id === "tabs" ? (
                    <TabsPreview {...value.props} />
                  ) : id === "zoom" && value.props.slider === true ? (
                    <ZoomSliderPreview {...value.props} />
                  ) : id === "date-picker" ||
                    id === "time-picker" ||
                    id === "color-picker" ? (
                    <PickerPreview
                      id={id}
                      {...getComponentDefaultProps(id, value.props)}
                      {...value.props}
                    />
                  ) : id === "number-input" ? (
                    <NumberInputPreview
                      {...getComponentDefaultProps(id, value.props)}
                      {...value.props}
                    />
                  ) : (variant.label === "Text content" && id !== "combobox") ||
                    (variant.label === "Add-ons" && id === "input") ? (
                    <TextEntryPreview id={id} {...value.props} />
                  ) : id === "textarea" ? (
                    <TextareaPreview
                      {...getComponentDefaultProps(id, value.props)}
                      {...value.props}
                    />
                  ) : isChoiceCardPreview ? (
                    <ChoiceCardPreview
                      {...value.props}
                      radio={id === "radio-cards"}
                    />
                  ) : id === "canvas-overlay" ? (
                    <Canvas
                      style={{
                        width: 152,
                        height: 100,
                      }}
                      overlays={React.createElement(Component, {
                        ...getComponentDefaultProps(id, value.props),
                        ...value.props,
                      })}
                    />
                  ) : id === "resize-rail" ? (
                    <ResizeRailPreviewFixture
                      horizontal={value.props.orientation === "horizontal"}
                    >
                      {React.createElement(Component, {
                        ...getComponentDefaultProps(id),
                        ...value.props,
                      })}
                    </ResizeRailPreviewFixture>
                  ) : id === "separator" ? (
                    <SeparatorPreviewFixture
                      vertical={value.props.orientation === "vertical"}
                    >
                      {React.createElement(Component, value.props)}
                    </SeparatorPreviewFixture>
                  ) : id === "view" ? (
                    <ViewPreviewFixture
                      label={variant.label}
                      props={{
                        ...getComponentDefaultProps(id, value.props),
                        ...value.props,
                      }}
                    />
                  ) : (
                    React.createElement(Component, {
                      ...getComponentDefaultProps(id, value.props),
                      ...value.props,
                    })
                  )}
                </View>
              ))}
            </View>
          </View>
        );
      })}
    </View>
  );
}

function ZoomSliderPreview(props: React.ComponentProps<typeof Zoom>) {
  const [value, setValue] = React.useState(50);

  return (
    <Zoom
      {...props}
      slider
      sliderProps={{
        value,
        onValueChange: (nextValue) => {
          if (typeof nextValue === "number") setValue(nextValue);
        },
      }}
    />
  );
}

function CameraPreviewFixture({
  playing: initiallyPlaying = false,
  seekable = false,
  ...props
}: Partial<CameraPreviewProps> & { seekable?: boolean }) {
  const [playing, setPlaying] = React.useState(initiallyPlaying);
  const [seconds, setSeconds] = React.useState(30);

  return (
    <CameraPreview
      {...cameraPreviewDefaultProps}
      {...props}
      playing={playing}
      onPlayingChange={setPlaying}
      {...(seekable
        ? {
            subtitle: `Archive at ${seconds} seconds`,
            onRewind: () => setSeconds((current) => Math.max(0, current - 10)),
            onFastForward: () => setSeconds((current) => current + 10),
          }
        : {})}
    />
  );
}

function TextEntryPreview({
  id,
  initialValue = "",
  placeholder,
  childrenStart,
  childrenEnd,
}: {
  id: string;
  initialValue?: string;
  placeholder?: string;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
}) {
  const [value, setValue] = React.useState(initialValue);
  const textProps = {
    value,
    placeholder,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => setValue(event.currentTarget.value),
  };
  const componentProps = getComponentDefaultProps(id);
  return React.createElement(componentPreviewRegistry[id], {
    ...componentProps,
    ...(id === "field" ? { children: <Input {...textProps} /> } : textProps),
    ...(id === "input" && (childrenStart != null || childrenEnd != null)
      ? { childrenStart, childrenEnd }
      : {}),
  });
}

function TabsPreview(props: Record<string, unknown>) {
  const tabsProps = {
    ...getComponentDefaultProps("tabs"),
    ...props,
  } as TabsProps;
  const [value, setValue] = React.useState(tabsProps.value);
  return <Tabs {...tabsProps} value={value} onValueChange={setValue} />;
}

function PickerPreview({
  id,
  initialValue,
  ...props
}: Omit<DatePickerProps, "value" | "onValueChange"> & {
  id: "date-picker" | "time-picker" | "color-picker";
  initialValue?: string;
}) {
  const [value, setValue] = React.useState(
    initialValue ??
      (id === "date-picker"
        ? "2026-11-25"
        : id === "time-picker"
          ? "09:30"
          : "#336699"),
  );
  const Picker =
    id === "date-picker"
      ? DatePicker
      : id === "time-picker"
        ? TimePicker
        : ColorPicker;
  return <Picker {...props} value={value} onValueChange={setValue} />;
}

function NumberInputPreview({
  initialValue = 24.5,
  ...props
}: Omit<NumberInputProps, "value" | "onValueChange"> & {
  initialValue?: number | null;
}) {
  const [value, setValue] = React.useState(initialValue);
  return <NumberInput {...props} value={value} onValueChange={setValue} />;
}

function TextareaPreview(props: TextareaProps) {
  const [value, setValue] = React.useState("Representative text");
  return (
    <Textarea
      {...props}
      value={value}
      onChange={(event) => setValue(event.currentTarget.value)}
    />
  );
}

function ChoiceCardPreview({
  radio,
  ...props
}: { radio: boolean } & Partial<CheckboxCardsProps & RadioCardsProps>) {
  const [checkedValues, setCheckedValues] = React.useState(["first"]);
  const [radioValue, setRadioValue] = React.useState<unknown>("first");
  const items = selectionItems.map((item) => ({
    ...item,
    subtitle: "Workspace option",
  }));

  return radio ? (
    <RadioCards
      aria-label="Options"
      {...props}
      items={props.items ?? items}
      value={radioValue}
      onValueChange={setRadioValue}
    />
  ) : (
    <CheckboxCards
      aria-label="Options"
      {...props}
      items={props.items ?? items}
      value={checkedValues}
      onValueChange={setCheckedValues}
    />
  );
}

function SeparatorPreviewFixture({
  children,
  vertical,
}: {
  children: React.ReactNode;
  vertical: boolean;
}) {
  const skeletonStyle = vertical ? { flex: "1 1 0", minWidth: 0 } : undefined;

  return (
    <View
      role="group"
      aria-label="Separator example"
      orientation={vertical ? "horizontal" : "vertical"}
      align="stretch"
      gap="xs"
      padding="none"
      style={{ width: "8rem" }}
    >
      <Skeleton style={skeletonStyle} />
      {children}
      <Skeleton style={skeletonStyle} />
    </View>
  );
}

function ResizeRailPreviewFixture({
  horizontal,
  children,
}: {
  horizontal: boolean;
  children: React.ReactNode;
}) {
  return (
    <View
      role="group"
      aria-label="Resize rail example"
      orientation={horizontal ? "vertical" : "horizontal"}
      align="stretch"
      gap="none"
      padding="none"
      style={{ height: "10rem", width: "18rem", maxWidth: "100%" }}
    >
      <View
        padding="md"
        border="none"
        depth={-1}
        style={{ flex: "1 1 0", minWidth: 0, minHeight: 0 }}
      >
        Panel A
      </View>
      {children}
      <View
        padding="md"
        border="none"
        depth={1}
        style={{ flex: "1 1 0", minWidth: 0, minHeight: 0 }}
      >
        Panel B
      </View>
    </View>
  );
}

function CommandPreviewFixture({
  initialValue = "",
  depth,
  open: openFromOutside,
  triggerLabel = depth === undefined ? "Open" : `Open at depth ${depth}`,
  trigger,
  ...props
}: Omit<
  Partial<CommandProps>,
  "inputValue" | "onInputValueChange" | "onOpenChange"
> & {
  initialValue?: string;
  triggerLabel?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [inputValue, setInputValue] = React.useState(initialValue);

  const command = (
    <Command
      {...props}
      depth={depth}
      inputValue={inputValue}
      items={
        props.items ?? [
          {
            id: "actions",
            label: "Actions",
            items: [
              {
                id: "open",
                title: "Open project",
                childrenStart: <span aria-hidden="true">↗</span>,
                childrenEnd: "⌘O",
                onSelect: () => {},
              },
              { id: "settings", title: "Settings", onSelect: () => {} },
              {
                id: "delete",
                title: "Delete",
                color: "destructive",
                onSelect: () => {},
              },
              {
                id: "unavailable",
                title: "Unavailable",
                disabled: true,
                onSelect: () => {},
              },
            ],
          },
        ]
      }
      onInputValueChange={setInputValue}
      onOpenChange={setOpen}
      open={open}
      trigger={
        openFromOutside
          ? undefined
          : (trigger ?? <Button>{triggerLabel}</Button>)
      }
    />
  );
  if (!openFromOutside) return command;

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open from outside</Button>
      {command}
    </>
  );
}
