import * as React from "react";
import type { DensitySize } from "density-css/contract";

export type PanelDirection = "row" | "column";
export type PanelLayer = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type PanelSize = DensitySize;

export type PanelProps = React.HTMLAttributes<HTMLDivElement> & {
  border?: boolean;
  direction?: PanelDirection;
  layer?: PanelLayer;
  size?: PanelSize;
};

export const Panel = React.forwardRef<HTMLDivElement, PanelProps>(
  function Panel(
    {
      border = false,
      direction = "column",
      layer = 1,
      size = "md",
      style,
      ...panelProps
    },
    ref,
  ) {
    return (
      <div
        ref={ref}
        data-dn-level={layer}
        data-dn-size={size}
        style={{
          ...style,
          display: "flex",
          flexDirection: direction,
          padding: "var(--dn-size-control-gap)",
          ...(border
            ? {
                outline: "1px solid var(--dn-color-border)",
                outlineOffset: "-1px",
              }
            : {}),
        }}
        {...panelProps}
      />
    );
  },
);

Panel.displayName = "Panel";
