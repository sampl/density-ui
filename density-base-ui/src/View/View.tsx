import * as React from "react";
import type {
  DensityAlignment,
  DensityDepth,
  DensityEmphasis,
  DensityGap,
  DensityHoverVisibility,
  DensityJustification,
  DensityLayout,
  DensityOrientation,
  DensityPadding,
} from "density-css/contract";

export type ViewAlign = DensityAlignment;
export type ViewDepth = DensityDepth;
export type ViewEmphasis = DensityEmphasis;
export type ViewGap = DensityGap;
export type ViewJustify = DensityJustification;
export type ViewLayout = DensityLayout;
export type ViewOrientation = DensityOrientation;
export type ViewPadding = DensityPadding;
export type ViewHoverVisibility = DensityHoverVisibility;

export type ViewProps = React.HTMLAttributes<HTMLDivElement> & {
  align?: ViewAlign;
  depth?: ViewDepth;
  emphasis?: ViewEmphasis;
  gap?: ViewGap;
  justify?: ViewJustify;
  layout?: ViewLayout;
  orientation?: ViewOrientation;
  padding?: ViewPadding;
  wrap?: boolean;
  hoverVisibility?: ViewHoverVisibility;
};

export const View = React.forwardRef<HTMLDivElement, ViewProps>(function View(
  {
    align,
    depth,
    emphasis,
    gap,
    justify,
    layout = "flex",
    orientation = "vertical",
    padding = "md",
    wrap = false,
    hoverVisibility = "always",
    style,
    ...viewProps
  },
  ref,
) {
  return (
    <div
      ref={ref}
      data-dn-align={align}
      data-dn-depth={depth}
      data-dn-emphasis={emphasis}
      data-dn-gap={gap}
      data-dn-justify={justify}
      data-dn-layout={layout}
      data-dn-orientation={orientation}
      data-dn-padding={padding}
      data-dn-presentation="view"
      data-dn-wrap={layout === "flex" && wrap ? "" : undefined}
      data-dn-reveal-target={
        hoverVisibility === "always" ? undefined : hoverVisibility
      }
      style={{
        width: "100%",
        ...style,
      }}
      {...viewProps}
    />
  );
});

View.displayName = "View";
