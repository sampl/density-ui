import type { DensityColor, DensitySize } from "density-css/contract";
import * as React from "react";
import "./Dot.css";

export type DotSize = DensitySize;
export type DotColor = DensityColor;

export type DotProps = React.HTMLAttributes<HTMLSpanElement> & {
  color?: DotColor;
  size?: DotSize;
};

export const Dot = React.forwardRef<HTMLSpanElement, DotProps>(function Dot(
  { className, color, size, ...props },
  ref,
) {
  const dotClassName = className
    ? `dn-base-ui-dot ${className}`
    : "dn-base-ui-dot";

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={dotClassName}
      data-dn-color={color}
      data-dn-radius="full"
      data-dn-size={size}
      {...props}
    />
  );
});

Dot.displayName = "Dot";
