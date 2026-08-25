import type { DensityColor, DensitySize } from "density-css/contract";
import * as React from "react";
import "./Indicator.css";

export type IndicatorSize = DensitySize;
export type IndicatorColor = DensityColor;
export type IndicatorStyle = "dot" | "swatch";

export type IndicatorProps = Omit<
  React.HTMLAttributes<HTMLSpanElement>,
  "children"
> & {
  color?: IndicatorColor;
  size?: IndicatorSize;
  indicatorStyle?: IndicatorStyle;
};

export const Indicator = React.forwardRef<HTMLSpanElement, IndicatorProps>(
  function Indicator(
    { className, color, indicatorStyle = "dot", size, ...props },
    ref,
  ) {
    const spanProps: React.HTMLAttributes<HTMLSpanElement> = { ...props };
    delete spanProps.children;
    const indicatorClassName = className
      ? `dn-base-ui-indicator ${className}`
      : "dn-base-ui-indicator";

    return (
      <span
        ref={ref}
        aria-hidden="true"
        className={indicatorClassName}
        data-dn-color={color}
        data-dn-indicator-style={indicatorStyle}
        data-dn-radius={indicatorStyle === "swatch" ? "2xs" : "full"}
        data-dn-size={size}
        {...spanProps}
      />
    );
  },
);

Indicator.displayName = "Indicator";
