import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import * as React from "react";
import type { DensityDepth } from "../../../core/index";

import { Button } from "../Button/Button";
import { Fade } from "../Fade/Fade";
import { ChevronRight } from "../../shared/icons/ChevronRight";
import "../../shared/icons/standalone-chevron.css";
import "./ScrollArea.css";

export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";
export type ScrollAreaScrollbarVisibility = "hover" | "always";
export type ScrollAreaScrollAnchor = "top" | "bottom";

export type ScrollAreaProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseScrollArea.Root>,
  "children"
> & {
  children: React.ReactNode;
  orientation?: ScrollAreaOrientation;
  scrollbarVisibility?: ScrollAreaScrollbarVisibility;
  scrollAnchor?: ScrollAreaScrollAnchor;
  showReturnToBottom?: boolean;
  showFades?: boolean;
  fadeDepth?: DensityDepth;
};

export function ScrollArea({
  children,
  className,
  orientation = "vertical",
  scrollbarVisibility = "hover",
  scrollAnchor = "top",
  showReturnToBottom = false,
  showFades = false,
  fadeDepth = "1",
  ...props
}: ScrollAreaProps) {
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const shouldStickToBottomRef = React.useRef(scrollAnchor === "bottom");
  const [isAwayFromBottom, setIsAwayFromBottom] = React.useState(false);
  const showVerticalScrollbar =
    orientation === "vertical" || orientation === "both";
  const showHorizontalScrollbar =
    orientation === "horizontal" || orientation === "both";

  React.useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;

    if (!viewport) {
      return;
    }

    const isAtBottom = () =>
      viewport.scrollTop + viewport.clientHeight >= viewport.scrollHeight - 1;

    const updateBottomState = () => {
      const atBottom = isAtBottom();
      shouldStickToBottomRef.current = atBottom;
      setIsAwayFromBottom(!atBottom);
    };

    const scrollToBottom = () => {
      viewport.scrollTop = viewport.scrollHeight;
      shouldStickToBottomRef.current = true;
      setIsAwayFromBottom(false);
    };

    const animationFrame = requestAnimationFrame(() => {
      if (scrollAnchor === "bottom") {
        scrollToBottom();
        return;
      }

      updateBottomState();
    });

    viewport.addEventListener("scroll", updateBottomState, { passive: true });

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(() => {
            if (scrollAnchor === "bottom" && shouldStickToBottomRef.current) {
              scrollToBottom();
              return;
            }

            updateBottomState();
          });

    resizeObserver?.observe(viewport);
    if (content) {
      resizeObserver?.observe(content);
    }

    return () => {
      cancelAnimationFrame(animationFrame);
      viewport.removeEventListener("scroll", updateBottomState);
      resizeObserver?.disconnect();
    };
  }, [scrollAnchor]);

  const returnToBottom = () => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    viewport.scrollTop = viewport.scrollHeight;
    shouldStickToBottomRef.current = true;
    setIsAwayFromBottom(false);
  };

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
      <BaseScrollArea.Viewport
        className="dn-base-ui-scroll-area-viewport"
        ref={viewportRef}
      >
        <BaseScrollArea.Content
          className="dn-base-ui-scroll-area-content"
          ref={contentRef}
        >
          {children}
        </BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      {showFades &&
        [
          ...(showVerticalScrollbar
            ? (["fade-out-top", "fade-out-bottom"] as const)
            : []),
          ...(showHorizontalScrollbar
            ? (["fade-out-left", "fade-out-right"] as const)
            : []),
        ].map((direction) => (
          <Fade
            key={direction}
            aria-hidden="true"
            className="dn-base-ui-scroll-area-fade"
            depth={fadeDepth}
            direction={direction}
          />
        ))}
      {showReturnToBottom && isAwayFromBottom ? (
        <Button
          aria-label="Return to bottom"
          className="dn-base-ui-scroll-area-return-to-bottom"
          data-dn-border="border"
          onClick={returnToBottom}
          radius="full"
          square
        >
          <ChevronRight className="dn-base-ui-scroll-area-return-to-bottom-icon dn-base-ui-standalone-chevron" />
        </Button>
      ) : null}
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
