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
  type ScrollAreaOrientation,
  type ScrollAreaScrollAnchor,
  type ScrollAreaScrollbarVisibility,
} from "../ScrollArea/ScrollArea";
import { Spinner } from "../Spinner/Spinner";
import "./View.css";

export type ViewAlign = DensityAlignment;
export type ViewAlignContent = DensityJustification | "stretch";
export type ViewJustifyItems = DensityAlignment;
export type ViewScroll = boolean | ScrollAreaOrientation;
export type ViewBorder =
  DensityBorder | boolean | DensityBorderEdge | readonly DensityBorderEdge[];
export type ViewDepth = DensityDepth;
export type ViewEmphasis = DensityEmphasis;
export type ViewFlex = DensityFlexMode;
export type ViewGap = DensityGap;
export type ViewGridTrack = "auto" | "fill" | "min-content" | "max-content";
export type ViewJustify = DensityJustification;
export type ViewLayout = DensityLayout;
export type ViewOrientation = DensityOrientation;
export type ViewOverflow = "visible" | "hidden" | "clip" | "auto" | "scroll";
export type ViewPadding = DensityPadding;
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
  alignContent?: ViewAlignContent;
  border?: ViewBorder;
  columns?: number | readonly ViewGridTrack[];
  depth?: ViewDepth;
  emphasis?: ViewEmphasis;
  flex?: ViewFlex;
  gap?: ViewGap;
  height?: "full";
  justify?: ViewJustify;
  justifyItems?: ViewJustifyItems;
  layout?: ViewLayout;
  orientation?: ViewOrientation;
  overflow?: ViewOverflow;
  overflowX?: ViewOverflow;
  overflowY?: ViewOverflow;
  padding?: ViewPadding;
  radius?: ViewRadius;
  rows?: readonly ViewGridTrack[];
  scroll?: ViewScroll;
  scrollAnchor?: ScrollAreaScrollAnchor;
  scrollbarVisibility?: ScrollAreaScrollbarVisibility;
  showReturnToBottom?: boolean;
  size?: ViewSize;
  width?: "auto";
  wrap?: boolean;
  hoverVisibility?: ViewHoverVisibility;
};

const gridTrackSizes: Record<ViewGridTrack, string> = {
  auto: "auto",
  fill: "minmax(0, 1fr)",
  "min-content": "min-content",
  "max-content": "max-content",
};

function getGridTrackTemplate(tracks: readonly ViewGridTrack[] | undefined) {
  if (!Array.isArray(tracks) || tracks.length === 0) return undefined;

  const sizes = Array.from(
    tracks,
    (track: ViewGridTrack) => gridTrackSizes[track],
  );
  if (sizes.some((size) => typeof size !== "string")) return undefined;

  return sizes.join(" ");
}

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
    alignContent,
    border,
    columns,
    depth,
    emphasis,
    flex,
    gap,
    height,
    justify,
    justifyItems,
    layout = "flex",
    orientation = "vertical",
    overflow,
    overflowX,
    overflowY,
    padding = "none",
    radius,
    rows,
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
  const isGrid = layout === "grid";
  const gridTemplateColumns =
    isGrid &&
    typeof columns === "number" &&
    Number.isSafeInteger(columns) &&
    columns > 0
      ? `repeat(${columns}, minmax(0, 1fr))`
      : undefined;
  const gridColumnTracks =
    isGrid && typeof columns !== "number"
      ? getGridTrackTemplate(columns)
      : undefined;
  const gridRowTracks = isGrid ? getGridTrackTemplate(rows) : undefined;

  const layoutStyle = {
    width: width ?? "100%",
    gridTemplateColumns,
    "--dn-view-grid-columns": gridColumnTracks,
    "--dn-view-grid-rows": gridRowTracks,
    ...style,
  } satisfies React.CSSProperties & {
    "--dn-view-grid-columns"?: string;
    "--dn-view-grid-rows"?: string;
  };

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
      data-dn-view-align-content={alignContent}
      data-dn-border={borderAttribute}
      data-dn-depth={depth}
      data-dn-emphasis={emphasis}
      data-dn-flex={flex}
      data-dn-gap={gap}
      data-dn-justify={justify}
      data-dn-view-justify-items={justifyItems}
      data-dn-layout={layout}
      data-dn-orientation={orientation}
      data-dn-padding={padding}
      data-dn-radius={radius}
      data-dn-size={size}
      data-dn-view-grid-columns={
        gridColumnTracks === undefined ? undefined : ""
      }
      data-dn-view-grid-rows={gridRowTracks === undefined ? undefined : ""}
      data-dn-view-height={height}
      data-dn-view-overflow={overflow}
      data-dn-view-overflow-x={overflowX}
      data-dn-view-overflow-y={overflowY}
      data-dn-wrap={layout === "flex" && wrap ? "" : undefined}
      data-dn-reveal-target={
        hoverVisibility === "always" ? undefined : hoverVisibility
      }
      style={layoutStyle}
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
          orientation={typeof scroll === "string" ? scroll : orientation}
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
