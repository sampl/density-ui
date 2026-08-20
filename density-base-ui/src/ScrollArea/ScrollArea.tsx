import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import * as React from "react";

import "./ScrollArea.css";

export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";
export type ScrollAreaScrollbarVisibility = "hover" | "always";

export type ScrollAreaProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseScrollArea.Root>,
  "children"
> & {
  children: React.ReactNode;
  orientation?: ScrollAreaOrientation;
  scrollbarVisibility?: ScrollAreaScrollbarVisibility;
};

export function ScrollArea({
  children,
  className,
  orientation = "vertical",
  scrollbarVisibility = "hover",
  ...props
}: ScrollAreaProps) {
  const showVerticalScrollbar =
    orientation === "vertical" || orientation === "both";
  const showHorizontalScrollbar =
    orientation === "horizontal" || orientation === "both";

  return (
    <BaseScrollArea.Root
      {...props}
      className={[
        "dn-base-ui-scroll-area",
        `dn-base-ui-scroll-area-${orientation}`,
        `dn-base-ui-scroll-area-scrollbar-${scrollbarVisibility}`,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <BaseScrollArea.Viewport className="dn-base-ui-scroll-area-viewport">
        <BaseScrollArea.Content className="dn-base-ui-scroll-area-content">
          {children}
        </BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      {showVerticalScrollbar && (
        <BaseScrollArea.Scrollbar
          className="dn-base-ui-scroll-area-scrollbar"
          orientation="vertical"
        >
          <BaseScrollArea.Thumb
            className="dn-base-ui-scroll-area-thumb"
            data-dn-radius="sm"
          />
        </BaseScrollArea.Scrollbar>
      )}
      {showHorizontalScrollbar && (
        <BaseScrollArea.Scrollbar
          className="dn-base-ui-scroll-area-scrollbar"
          orientation="horizontal"
        >
          <BaseScrollArea.Thumb
            className="dn-base-ui-scroll-area-thumb"
            data-dn-radius="sm"
          />
        </BaseScrollArea.Scrollbar>
      )}
      {orientation === "both" && (
        <BaseScrollArea.Corner className="dn-base-ui-scroll-area-corner" />
      )}
    </BaseScrollArea.Root>
  );
}

ScrollArea.displayName = "ScrollArea";
