import type { DensitySize } from "density-css/contract";
import * as React from "react";

import "./Spinner.css";

export type SpinnerSize = DensitySize;
export type SpinnerOrientation = "horizontal" | "vertical";

export type SpinnerProps = React.HTMLAttributes<HTMLSpanElement> & {
  label?: React.ReactNode;
  size?: SpinnerSize;
  orientation?: SpinnerOrientation;
};

export function Spinner({
  className,
  label,
  size: densitySize,
  orientation = "horizontal",
  ...props
}: SpinnerProps) {
  const hasLabel = label !== undefined && label !== null;

  return (
    <span
      {...props}
      aria-hidden={hasLabel ? undefined : true}
      className={["dn-base-ui-spinner", className]
        .filter(Boolean)
        .join(" ")}
      data-dn-orientation={orientation}
      data-dn-size={densitySize}
      role={hasLabel ? "status" : undefined}
    >
      <span className="dn-base-ui-spinner-indicator" />
      {hasLabel && (
        <span className="dn-base-ui-spinner-label">{label}</span>
      )}
    </span>
  );
}

Spinner.displayName = "Spinner";
