import * as React from "react";
import {
  Button,
  CheckboxGroup,
  Command,
  Label,
  Panel,
  RadioGroup,
  Separator,
  View,
} from "density-ui/react";
import getComponentDefaultProps, {
  selectionItems,
} from "./componentDefaultProps";
import { componentPreviewRegistry } from "./componentPreviewRegistry";
import { getComponentPreviewVariantRows } from "./componentPreviewVariants";
import "./ComponentPreview.css";

const wideComponentIds = new Set([
  "field",
  "area-chart",
  "bar-chart",
  "histogram",
  "line-chart",
  "pie-chart",
  "scatter-plot",
  "view",
]);

const fadePreviewStyle: React.CSSProperties = {
  background: "var(--dn-color-depth-3)",
  minHeight: "8rem",
  minWidth: "16rem",
  overflow: "hidden",
  position: "relative",
  width: "16rem",
};

/** Renders one gallery route using its registered component, fixtures, and variants. */
export function ComponentPreview({ id }: { id: string }) {
  if (id === "command") return <CommandPreviewFixture />;

  const Component = componentPreviewRegistry[id];
  if (!Component) return <p>Demo registration is missing.</p>;
  const hasWideInstances = wideComponentIds.has(id);
  const hasFadeInstances = id === "fade";
  const hasScrollAreaInstances = id === "scroll-area";

  return (
    <View gap="lg" padding={false}>
      {getComponentPreviewVariantRows(id).map((variant, index) => {
        const isButtonColorMatrix =
          id === "button" && variant.label === "color";
        const hasLeadingIconInstances = variant.label === "Leading icon";
        const isChoiceCardPreview =
          (id === "checkbox" && variant.label === "Cards") ||
          ((id === "checkbox-group" || id === "radio-group") &&
            variant.label === "card");

        return (
          <View
            aria-label={variant.label}
            className="gallery-variant"
            data-gallery-variant=""
            gap="sm"
            key={variant.label}
            padding={false}
          >
            {index > 0 ? <Separator /> : null}
            <Label
              className="gallery-variant-name"
              title
              size="sm"
              style={{ fontFamily: "var(--dn-font-family-mono)" }}
            >
              {variant.label}
            </Label>
            <View
              align="start"
              className="gallery-variant-values"
              gap="lg"
              layout={isButtonColorMatrix ? "grid" : "flex"}
              orientation={isButtonColorMatrix ? undefined : "horizontal"}
              padding={false}
              style={
                isButtonColorMatrix
                  ? { gridTemplateColumns: "repeat(6, minmax(0, 1fr))" }
                  : undefined
              }
              wrap={!isButtonColorMatrix}
            >
              {variant.values.map((value) => (
                <View
                  gap="xs"
                  key={value.label}
                  padding={false}
                  style={
                    hasLeadingIconInstances
                      ? { minWidth: 0, width: "min(100%, 24rem)" }
                      : hasScrollAreaInstances
                        ? { minWidth: 0, width: "min(100%, 18rem)" }
                        : hasFadeInstances
                          ? fadePreviewStyle
                          : hasWideInstances
                            ? { flex: "1 1 100%", minWidth: 0 }
                            : isButtonColorMatrix
                              ? { minWidth: 0, width: "auto" }
                              : { minWidth: "max-content", width: "auto" }
                  }
                >
                  <Label
                    size="xs"
                    emphasis="ghost-tertiary"
                    style={{ fontFamily: "var(--dn-font-family-mono)" }}
                  >
                    {value.label}
                  </Label>
                  {isChoiceCardPreview ? (
                    <ChoiceCardPreview
                      card={value.props.card === true}
                      radio={id === "radio-group"}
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

function ChoiceCardPreview({ card, radio }: { card: boolean; radio: boolean }) {
  const [checkedValues, setCheckedValues] = React.useState(["first"]);
  const [radioValue, setRadioValue] = React.useState<unknown>("first");

  return radio ? (
    <RadioGroup
      aria-label="Options"
      card={card}
      items={selectionItems}
      value={radioValue}
      onValueChange={setRadioValue}
    />
  ) : (
    <CheckboxGroup
      aria-label="Options"
      card={card}
      items={selectionItems}
      value={checkedValues}
      onValueChange={setCheckedValues}
    />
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
      padding={false}
      style={{ height: "10rem", width: "18rem", maxWidth: "100%" }}
    >
      <Panel depth="2" style={{ flex: "1 1 0", minWidth: 0, minHeight: 0 }}>
        Panel A
      </Panel>
      {children}
      <Panel depth="3" style={{ flex: "1 1 0", minWidth: 0, minHeight: 0 }}>
        Panel B
      </Panel>
    </View>
  );
}

function CommandPreviewFixture() {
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
