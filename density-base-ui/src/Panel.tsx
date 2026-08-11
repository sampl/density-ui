import * as React from "react";
import type {
  DensityDepth,
  DensityPadding,
  DensitySize,
} from "density-css/contract";

export type PanelDirection = "row" | "column";
export type PanelDepth = DensityDepth;
export type PanelBorder = boolean | "top" | "right" | "bottom" | "left";
export type PanelSize = DensitySize;

const panelBorderShadows: Record<Exclude<PanelBorder, boolean>, string> = {
  top: "inset 0 1px 0 0 var(--dn-color-border)",
  right: "inset -1px 0 0 0 var(--dn-color-border)",
  bottom: "inset 0 -1px 0 0 var(--dn-color-border)",
  left: "inset 1px 0 0 0 var(--dn-color-border)",
};

export type PanelProps = Omit<React.HTMLAttributes<HTMLDivElement>, "title"> & {
  border?: PanelBorder;
  depth?: PanelDepth;
  direction?: PanelDirection;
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
      direction = "column",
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
    const borderShadow =
      border === true
        ? "inset 0 0 0 1px var(--dn-color-border)"
        : border === false
          ? undefined
          : panelBorderShadows[border];
    const resolvedPadding = padding ?? "md";

    return (
      <div
        ref={ref}
        data-dn-depth={depth}
        data-dn-padding={resolvedPadding}
        data-dn-size={size}
        title={nativeTitle}
        style={{
          display: "flex",
          flexDirection: direction,
          gap: "var(--dn-size-control-gap)",
          padding: "var(--dn-size-control-pad)",
          width: "100%",
          boxShadow: borderShadow,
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
