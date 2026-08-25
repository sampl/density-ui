import * as React from "react";
import type {
  DensityDepth,
  DensityBorder,
  DensityEmphasis,
  DensityGap,
  DensityPadding,
  DensitySize,
} from "density-css/contract";
import {
  ScrollArea,
  type ScrollAreaScrollAnchor,
  type ScrollAreaScrollbarVisibility,
} from "../ScrollArea/ScrollArea";
import { View } from "../View/View";
import { Close } from "../Close/Close";
import "./Panel.css";

export type PanelOrientation = "horizontal" | "vertical";
export type PanelDepth = DensityDepth;
export type PanelGap = DensityGap;
export type PanelBorder = DensityBorder;
export type PanelSize = DensitySize;
export type PanelScroll = boolean;
export type PanelScrollAnchor = ScrollAreaScrollAnchor;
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
  scrollAnchor?: PanelScrollAnchor;
  scrollbarVisibility?: PanelScrollbarVisibility;
  showReturnToBottom?: boolean;
  size?: PanelSize;
  dismissable?: boolean;
  onDismiss?: () => void;
};

export const Panel = React.forwardRef<HTMLDivElement, PanelProps>(
  function Panel(
    {
      border = "none",
      depth = "1",
      emphasis,
      gap,
      orientation = "vertical",
      nativeTitle,
      padding,
      scroll = false,
      scrollAnchor,
      scrollbarVisibility = "hover",
      showReturnToBottom,
      size,
      dismissable = false,
      onDismiss,
      style,
      children,
      ...panelProps
    },
    ref,
  ) {
    const resolvedPadding = padding ?? "md";
    return (
      <View
        ref={ref}
        data-dn-border={border}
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
        {dismissable ? (
          <Close
            className="dn-base-ui-panel-dismiss"
            emphasis="ghost-primary"
            onClick={onDismiss}
          />
        ) : null}
        {scroll ? (
          <ScrollArea
            className="dn-base-ui-panel-scroll-area"
            orientation={
              orientation === "horizontal" ? "horizontal" : "vertical"
            }
            scrollAnchor={scrollAnchor}
            scrollbarVisibility={scrollbarVisibility}
            showReturnToBottom={showReturnToBottom}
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
