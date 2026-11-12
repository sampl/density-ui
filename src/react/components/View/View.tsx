import * as React from "react";
import type {
  DensityAlignment,
  DensityBorder,
  DensityDepth,
  DensityEmphasis,
  DensityGap,
  DensityHoverVisibility,
  DensityJustification,
  DensityLayout,
  DensityOrientation,
  DensityPadding,
  DensitySize,
} from "../../../core/index";

import { EmptyState } from "../EmptyState/EmptyState";
import type { EmptyStateProps } from "../EmptyState/EmptyState";
import { ErrorState } from "../ErrorState/ErrorState";
import type { ErrorStateProps } from "../ErrorState/ErrorState";
import {
  ScrollArea,
  type ScrollAreaScrollAnchor,
  type ScrollAreaScrollbarVisibility,
} from "../ScrollArea/ScrollArea";
import { Spinner } from "../Spinner/Spinner";
import "./View.css";

export type ViewAlign = DensityAlignment;
export type ViewBorder = DensityBorder;
export type ViewDepth = DensityDepth;
export type ViewEmphasis = DensityEmphasis;
export type ViewGap = DensityGap;
export type ViewJustify = DensityJustification;
export type ViewLayout = DensityLayout;
export type ViewOrientation = DensityOrientation;
export type ViewPadding = DensityPadding;
export type ViewSize = DensitySize;
export type ViewHoverVisibility = DensityHoverVisibility;

export type ViewProps = React.HTMLAttributes<HTMLDivElement> & {
  loading?: boolean;
  loadingLabel?: React.ReactNode;
  empty?: boolean;
  emptyState?: EmptyStateProps;
  error?: ErrorStateProps;
  align?: ViewAlign;
  border?: ViewBorder;
  columns?: number;
  depth?: ViewDepth;
  emphasis?: ViewEmphasis;
  gap?: ViewGap;
  justify?: ViewJustify;
  layout?: ViewLayout;
  orientation?: ViewOrientation;
  padding?: ViewPadding;
  scroll?: boolean;
  scrollAnchor?: ScrollAreaScrollAnchor;
  scrollbarVisibility?: ScrollAreaScrollbarVisibility;
  showReturnToBottom?: boolean;
  size?: ViewSize;
  width?: "auto";
  wrap?: boolean;
  hoverVisibility?: ViewHoverVisibility;
};

export const View = React.forwardRef<HTMLDivElement, ViewProps>(function View(
  {
    loading = false,
    loadingLabel = "Loading",
    empty = false,
    emptyState,
    error,
    children,
    "aria-busy": ariaBusy,
    align,
    border,
    columns,
    depth,
    emphasis,
    gap,
    justify,
    layout = "flex",
    orientation = "vertical",
    padding = true,
    scroll = false,
    scrollAnchor = "top",
    scrollbarVisibility = "hover",
    showReturnToBottom = false,
    size,
    width,
    wrap = false,
    hoverVisibility = "always",
    style,
    ...viewProps
  },
  ref,
) {
  const gridTemplateColumns =
    layout === "grid" &&
    columns !== undefined &&
    Number.isSafeInteger(columns) &&
    columns > 0
      ? `repeat(${columns}, minmax(0, 1fr))`
      : undefined;

  return (
    <div
      ref={ref}
      data-dn-align={align}
      data-dn-border={border}
      data-dn-depth={depth}
      data-dn-emphasis={emphasis}
      data-dn-gap={gap}
      data-dn-justify={justify}
      data-dn-layout={layout}
      data-dn-orientation={orientation}
      data-dn-padding={padding ? undefined : "false"}
      data-dn-size={size}
      data-dn-wrap={layout === "flex" && wrap ? "" : undefined}
      data-dn-reveal-target={
        hoverVisibility === "always" ? undefined : hoverVisibility
      }
      style={{
        width: width ?? "100%",
        gridTemplateColumns,
        ...style,
      }}
      {...viewProps}
      aria-busy={!error && loading ? true : ariaBusy}
    >
      {error ? (
        <ErrorState {...error} />
      ) : loading ? (
        <div className="dn-base-ui-view-state">
          <Spinner label={loadingLabel ?? "Loading"} />
        </div>
      ) : empty ? (
        <EmptyState {...emptyState} />
      ) : scroll ? (
        <ScrollArea
          className="dn-base-ui-view-scroll-area"
          orientation={orientation}
          scrollAnchor={scrollAnchor}
          scrollbarVisibility={scrollbarVisibility}
          showReturnToBottom={showReturnToBottom}
        >
          {children}
        </ScrollArea>
      ) : (
        children
      )}
    </div>
  );
});

View.displayName = "View";
