import * as React from "react";
import type {
  DensityDepth,
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "density-css/contract";
import { ScrollArea } from "./ScrollArea";
import "./Panel.css";

export type PanelOrientation = "horizontal" | "vertical";
export type PanelDepth = DensityDepth;
export type PanelBorder = boolean;
export type PanelSize = DensitySize;
export type PanelScroll = boolean;

export type PanelProps = Omit<React.HTMLAttributes<HTMLDivElement>, "title"> & {
  border?: PanelBorder;
  depth?: PanelDepth;
  emphasis?: DensityEmphasis;
  orientation?: PanelOrientation;
  nativeTitle?: string;
  padding?: DensityPadding;
  scroll?: PanelScroll;
  size?: PanelSize;
  title?: React.ReactNode;
};

export const Panel = React.forwardRef<HTMLDivElement, PanelProps>(
  function Panel(
    {
      border = false,
      depth = "1",
      emphasis,
      orientation = "vertical",
      nativeTitle,
      padding,
      scroll = false,
      size,
      style,
      title,
      children,
      ...panelProps
    },
    ref,
  ) {
    const resolvedPadding = padding ?? "md";
    const borderAttribute = border ? "" : undefined;

    return (
      <div
        ref={ref}
        data-dn-border={borderAttribute}
        data-dn-depth={depth}
        data-dn-emphasis={emphasis}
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
          <span data-dn-emphasis="secondary" data-dn-presentation="label">
            {title}
          </span>
        ) : null}
        {scroll ? (
          <ScrollArea
            className="dn-base-ui-panel-scroll-area"
            orientation={
              orientation === "horizontal" ? "horizontal" : "vertical"
            }
          >
            {children}
          </ScrollArea>
        ) : (
          children
        )}
      </div>
    );
  },
);

Panel.displayName = "Panel";
