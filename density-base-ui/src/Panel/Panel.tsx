import * as React from "react";
import type {
  DensityDepth,
  DensityEmphasis,
  DensityGap,
  DensityPadding,
  DensitySize,
} from "density-css/contract";
import { ScrollArea, type ScrollAreaScrollbarVisibility } from "../ScrollArea/ScrollArea";
import { View } from "../View/View";
import "./Panel.css";

export type PanelOrientation = "horizontal" | "vertical";
export type PanelDepth = DensityDepth;
export type PanelGap = DensityGap;
export type PanelBorder = boolean;
export type PanelSize = DensitySize;
export type PanelScroll = boolean;
export type PanelScrollbarVisibility = ScrollAreaScrollbarVisibility;

export type PanelProps = Omit<React.HTMLAttributes<HTMLDivElement>, "title"> & {
  border?: PanelBorder;
  depth?: PanelDepth;
  emphasis?: DensityEmphasis;
  gap?: PanelGap;
  orientation?: PanelOrientation;
  nativeTitle?: string;
  padding?: DensityPadding;
  scroll?: PanelScroll;
  scrollbarVisibility?: PanelScrollbarVisibility;
  size?: PanelSize;
};

export const Panel = React.forwardRef<HTMLDivElement, PanelProps>(
  function Panel(
    {
      border = false,
      depth = "1",
      emphasis,
      gap,
      orientation = "vertical",
      nativeTitle,
      padding,
      scroll = false,
      scrollbarVisibility = "hover",
      size,
      style,
      children,
      ...panelProps
    },
    ref,
  ) {
    const resolvedPadding = padding ?? "md";
    const borderAttribute = border ? "" : undefined;

    return (
      <View
        ref={ref}
        data-dn-border={borderAttribute}
        data-dn-presentation="panel"
        depth={depth}
        emphasis={emphasis}
        gap={gap}
        title={nativeTitle}
        style={style}
        orientation={orientation}
        padding={resolvedPadding}
        data-dn-size={size}
        {...panelProps}
      >
        {scroll ? (
          <ScrollArea
            className="dn-base-ui-panel-scroll-area"
            orientation={
              orientation === "horizontal" ? "horizontal" : "vertical"
            }
            scrollbarVisibility={scrollbarVisibility}
          >
            {children}
          </ScrollArea>
        ) : (
          children
        )}
      </View>
    );
  },
);

Panel.displayName = "Panel";
