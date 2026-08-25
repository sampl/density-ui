import * as React from "react";
import { Label, Separator, View } from "density-base-ui";
import {
  CommandPreviewFixture,
  getComponentPreviewProps,
} from "./componentPreviewFixtures";
import { componentPreviewRegistry } from "./componentPreviewRegistry";
import { getComponentPreviewVariantRows } from "./componentPreviewVariants";

const wideComponentIds = new Set([
  "area-chart",
  "bar-chart",
  "histogram",
  "line-chart",
  "pie-chart",
  "scatter-plot",
]);

/** Renders one gallery route using its registered component, fixtures, and variants. */
export function ComponentPreview({ id }: { id: string }) {
  if (id === "command") return <CommandPreviewFixture />;

  const Component = componentPreviewRegistry[id];
  if (!Component) return <p>Demo registration is missing.</p>;
  const hasWideInstances = wideComponentIds.has(id);

  return (
    <View gap="lg" padding="none">
      {getComponentPreviewVariantRows(id).map((variant, index) => (
        <View
          aria-label={variant.label}
          data-gallery-variant=""
          gap="sm"
          key={variant.label}
          padding="none"
        >
          {index > 0 ? <Separator /> : null}
          <Label title size="xl">
            {variant.label}
          </Label>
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
                <Label size="xs" emphasis="ghost-tertiary">
                  {value.label}
                </Label>
                {React.createElement(Component, {
                  ...getComponentPreviewProps(id),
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
