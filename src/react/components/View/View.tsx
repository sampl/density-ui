import * as React from "react";
import type {
  DensityAlignment,
  DensityBorder,
  DensityBorderEdge,
  DensityDepth,
  DensityEmphasis,
  DensityFlexMode,
  DensityGap,
  DensityHoverVisibility,
  DensityJustification,
  DensityLayout,
  DensityLayoutPadding,
  DensityOrientation,
  DensityPadding,
  DensityRadius,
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
export type ViewBorder =
  DensityBorder | boolean | DensityBorderEdge | readonly DensityBorderEdge[];
export type ViewDepth = DensityDepth;
export type ViewEmphasis = DensityEmphasis;
export type ViewFlex = DensityFlexMode;
export type ViewGap = DensityGap;
export type ViewJustify = DensityJustification;
export type ViewLayout = DensityLayout;
export type ViewOrientation = DensityOrientation;
export type ViewPadding = DensityPadding | DensityLayoutPadding;
export type ViewRadius = DensityRadius;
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
  flex?: ViewFlex;
  gap?: ViewGap;
  justify?: ViewJustify;
  layout?: ViewLayout;
  orientation?: ViewOrientation;
  padding?: ViewPadding;
  radius?: ViewRadius;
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
    flex,
    gap,
    justify,
    layout = "flex",
    orientation = "vertical",
    padding = true,
    radius,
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
  let borderAttribute: string | undefined;
  if (typeof border === "boolean") {
    borderAttribute = border ? "border" : "none";
  } else if (typeof border === "string") {
    borderAttribute = border;
  } else {
    borderAttribute = border?.join(" ") || undefined;
  }

  return (
    <div
      ref={ref}
      data-dn-align={align}
      data-dn-border={borderAttribute}
      data-dn-depth={depth}
      data-dn-emphasis={emphasis}
      data-dn-flex={flex}
      data-dn-gap={gap}
      data-dn-justify={justify}
      data-dn-layout={layout}
      data-dn-orientation={orientation}
      data-dn-padding={padding === true ? undefined : String(padding)}
      data-dn-radius={radius}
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
