import type { DensityEmphasis, DensitySize } from "density-css/contract";
import * as React from "react";

import "./LoadingSpinner.css";

export type LoadingSpinnerEmphasis = DensityEmphasis;
export type LoadingSpinnerSize = DensitySize;
export type LoadingSpinnerOrientation = "horizontal" | "vertical";

export type LoadingSpinnerProps = React.HTMLAttributes<HTMLSpanElement> & {
  label?: React.ReactNode;
  showLabel?: boolean;
  emphasis?: LoadingSpinnerEmphasis;
  size?: LoadingSpinnerSize;
  orientation?: LoadingSpinnerOrientation;
};

export function LoadingSpinner({
  className,
  label,
  showLabel = false,
  emphasis: densityEmphasis,
  size: densitySize,
  orientation = "horizontal",
  ...props
}: LoadingSpinnerProps) {
  const hasLabel = label !== undefined && label !== null;

  return (
    <span
      {...props}
      aria-hidden={hasLabel ? undefined : true}
      className={["dn-base-ui-loading-spinner", className]
        .filter(Boolean)
        .join(" ")}
      data-dn-emphasis={densityEmphasis}
      data-dn-orientation={orientation}
      data-dn-size={densitySize}
      role={hasLabel ? "status" : undefined}
    >
      <span className="dn-base-ui-loading-spinner-indicator" />
      {hasLabel && (
        <span
          className={
            showLabel
              ? "dn-base-ui-loading-spinner-label"
              : "dn-base-ui-loading-spinner-label dn-base-ui-loading-spinner-label-hidden"
          }
        >
          {label}
        </span>
      )}
    </span>
  );
}

LoadingSpinner.displayName = "LoadingSpinner";
