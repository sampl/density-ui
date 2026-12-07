import { Progress as BaseProgress } from "@base-ui/react/progress";
import type { DensityEmphasis, DensitySize } from "../../../core/index";
import * as React from "react";

import type { TrackThickness } from "../../shared/trackThickness";
import "../../shared/trackThickness.css";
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
  thickness?: TrackThickness;
};

export function Progress({
  className,
  label,
  showValue = false,
  value,
  emphasis: densityEmphasis,
  size: densitySize,
  thickness = "sm",
  ...props
}: ProgressProps) {
  return (
    <BaseProgress.Root
      {...props}
      className={["dn-base-ui-progress", className].filter(Boolean).join(" ")}
      data-dn-emphasis={densityEmphasis}
      data-dn-size={densitySize}
      data-dn-thickness={thickness}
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
