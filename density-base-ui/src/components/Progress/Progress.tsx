import { Progress as BaseProgress } from "@base-ui/react/progress";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import * as React from "react";

import "./Progress.css";

export type ProgressEmphasis = DensityEmphasis;
export type ProgressSize = DensitySize;

export type ProgressProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseProgress.Root>,
  "children"
> & {
  label?: React.ReactNode;
  showValue?: boolean;
  emphasis?: ProgressEmphasis;
  size?: ProgressSize;
};

export function Progress({
  className,
  label,
  showValue = false,
  value,
  emphasis: densityEmphasis,
  size: densitySize,
  ...props
}: ProgressProps) {
  return (
    <BaseProgress.Root
      {...props}
      className={["dn-base-ui-progress", className].filter(Boolean).join(" ")}
      data-dn-emphasis={densityEmphasis}
      data-dn-size={densitySize}
      value={value}
    >
      {(label || showValue) && (
        <div className="dn-base-ui-progress-header">
          {label && (
            <BaseProgress.Label className="dn-base-ui-progress-label">
              {label}
            </BaseProgress.Label>
          )}
          {showValue && (
            <BaseProgress.Value className="dn-base-ui-progress-value">
              {(formattedValue) => formattedValue}
            </BaseProgress.Value>
          )}
        </div>
      )}
      <BaseProgress.Track
        className="dn-base-ui-progress-track"
        data-dn-radius="sm"
      >
        <BaseProgress.Indicator className="dn-base-ui-progress-indicator" />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}

Progress.displayName = "Progress";
