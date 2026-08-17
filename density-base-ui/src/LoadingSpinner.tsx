import type { DensitySize } from "density-css/contract";
import * as React from "react";

import "./LoadingSpinner.css";

export type LoadingSpinnerSize = DensitySize;
export type LoadingSpinnerOrientation = "horizontal" | "vertical";

export type LoadingSpinnerProps = React.HTMLAttributes<HTMLSpanElement> & {
  label?: React.ReactNode;
  size?: LoadingSpinnerSize;
  orientation?: LoadingSpinnerOrientation;
};

export function LoadingSpinner({
  className,
  label,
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
      data-dn-orientation={orientation}
      data-dn-size={densitySize}
      role={hasLabel ? "status" : undefined}
    >
      <span className="dn-base-ui-loading-spinner-indicator" />
      {hasLabel && (
        <span className="dn-base-ui-loading-spinner-label">{label}</span>
      )}
    </span>
  );
}

LoadingSpinner.displayName = "LoadingSpinner";
