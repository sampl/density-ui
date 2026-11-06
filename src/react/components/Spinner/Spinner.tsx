import type { DensityEmphasis, DensitySize } from "../../../core/index";
import * as React from "react";

import "./Spinner.css";

export type SpinnerSize = DensitySize;
export type SpinnerEmphasis = Extract<
  DensityEmphasis,
  "primary" | "secondary" | "ghost-secondary" | "ghost-tertiary"
>;
export type SpinnerOrientation = "horizontal" | "vertical";

export type SpinnerProps = React.HTMLAttributes<HTMLSpanElement> & {
  label?: React.ReactNode;
  size?: SpinnerSize;
  emphasis?: SpinnerEmphasis;
  orientation?: SpinnerOrientation;
};

export function Spinner({
  className,
  label,
  size: densitySize,
  orientation = "horizontal",
  emphasis,
  ...props
}: SpinnerProps) {
  const hasLabel = label !== undefined && label !== null;

  return (
    <span
      {...props}
      aria-hidden={hasLabel ? undefined : true}
      className={["dn-base-ui-spinner", className].filter(Boolean).join(" ")}
      data-dn-emphasis={emphasis}
      data-dn-orientation={orientation}
      data-dn-size={densitySize}
      role={hasLabel ? "status" : undefined}
    >
      <span className="dn-base-ui-spinner-indicator" />
      {hasLabel && <span className="dn-base-ui-spinner-label">{label}</span>}
    </span>
  );
}

Spinner.displayName = "Spinner";
