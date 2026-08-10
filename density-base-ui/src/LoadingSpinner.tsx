import type { DensityEmphasis, DensitySize } from "density-css/contract";
import * as React from "react";

import "./LoadingSpinner.css";

export type LoadingSpinnerEmphasis = DensityEmphasis;
export type LoadingSpinnerSize = DensitySize;

export type LoadingSpinnerProps = React.HTMLAttributes<HTMLSpanElement> & {
  label?: React.ReactNode;
  showLabel?: boolean;
  "density-emphasis"?: LoadingSpinnerEmphasis;
  "density-size"?: LoadingSpinnerSize;
};

export function LoadingSpinner({
  className,
  label,
  showLabel = false,
  "density-emphasis": densityEmphasis,
  "density-size": densitySize,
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
      data-density-emphasis={densityEmphasis}
      data-density-size={densitySize}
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
