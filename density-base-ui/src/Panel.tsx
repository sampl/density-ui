import * as React from "react";
import type {
  DensityDepth,
  DensityPadding,
  DensitySize,
} from "density-css/contract";

export type PanelOrientation = "horizontal" | "vertical";
export type PanelDepth = DensityDepth;
export type PanelBorder = boolean | "top" | "right" | "bottom" | "left";
export type PanelSize = DensitySize;

export type PanelProps = Omit<React.HTMLAttributes<HTMLDivElement>, "title"> & {
  border?: PanelBorder;
  depth?: PanelDepth;
  orientation?: PanelOrientation;
  nativeTitle?: string;
  padding?: DensityPadding;
  size?: PanelSize;
  title?: React.ReactNode;
};

export const Panel = React.forwardRef<HTMLDivElement, PanelProps>(
  function Panel(
    {
      border = false,
      depth = "1",
      orientation = "vertical",
      nativeTitle,
      padding,
      size = "md",
      style,
      title,
      children,
      ...panelProps
    },
    ref,
  ) {
    const resolvedPadding = padding ?? "md";
    const borderAttribute = border === true ? "" : border || undefined;

    return (
      <div
        ref={ref}
        data-dn-border={borderAttribute}
        data-dn-depth={depth}
        data-dn-padding={resolvedPadding}
        data-dn-presentation="panel"
        data-dn-size={size}
        title={nativeTitle}
        style={{
          display: "flex",
          flexDirection: orientation === "horizontal" ? "row" : "column",
          gap: "var(--dn-size-control-gap)",
          padding: "var(--dn-size-control-pad)",
          width: "100%",
          ...style,
        }}
        {...panelProps}
      >
        {title != null ? (
          <span
            data-dn-emphasis="secondary"
            data-dn-presentation="label"
            data-dn-size="2xs"
          >
            {title}
          </span>
        ) : null}
        {children}
      </div>
    );
  },
);

Panel.displayName = "Panel";
