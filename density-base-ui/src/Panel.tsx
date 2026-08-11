import * as React from "react";
import type { DensityLevel, DensitySize } from "density-css/contract";

export type PanelDirection = "row" | "column";
export type PanelLayer = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type PanelLevel = DensityLevel;
export type PanelBorder = boolean | "top" | "right" | "bottom" | "left";
export type PanelSize = DensitySize;

const panelBorderShadows: Record<Exclude<PanelBorder, boolean>, string> = {
  top: "inset 0 1px 0 0 var(--dn-color-border)",
  right: "inset -1px 0 0 0 var(--dn-color-border)",
  bottom: "inset 0 -1px 0 0 var(--dn-color-border)",
  left: "inset 1px 0 0 0 var(--dn-color-border)",
};

export type PanelProps = React.HTMLAttributes<HTMLDivElement> & {
  border?: PanelBorder;
  direction?: PanelDirection;
  "density-level"?: PanelLevel;
  layer?: PanelLayer;
  padding?: boolean;
  size?: PanelSize;
};

export const Panel = React.forwardRef<HTMLDivElement, PanelProps>(
  function Panel(
    {
      border = false,
      direction = "column",
      "density-level": densityLevel,
      layer,
      padding = true,
      size = "md",
      style,
      ...panelProps
    },
    ref,
  ) {
    const resolvedDensityLevel =
      densityLevel ?? (layer === undefined ? "1" : String(layer));
    const borderShadow =
      border === true
        ? "inset 0 0 0 1px var(--dn-color-border)"
        : border === false
          ? undefined
          : panelBorderShadows[border];

    return (
      <div
        ref={ref}
        data-dn-level={resolvedDensityLevel}
        data-dn-size={size}
        style={{
          display: "flex",
          flexDirection: direction,
          gap: "var(--dn-size-control-gap)",
          padding: padding ? "var(--dn-size-control-gap)" : undefined,
          width: "100%",
          boxShadow: borderShadow,
          ...style,
        }}
        {...panelProps}
      />
    );
  },
);

Panel.displayName = "Panel";
