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
  renderValue?: (
    formattedValue: string | null,
    value: number | null,
  ) => React.ReactNode;
  "density-emphasis"?: ProgressEmphasis;
  "density-size"?: ProgressSize;
};

export function Progress({
  className,
  label,
  renderValue,
  showValue = false,
  value,
  "density-emphasis": densityEmphasis,
  "density-size": densitySize,
  ...props
}: ProgressProps) {
  return (
    <BaseProgress.Root
      {...props}
      className={["dn-base-ui-progress", className].filter(Boolean).join(" ")}
      data-density-emphasis={densityEmphasis}
      data-density-size={densitySize}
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
              {(formattedValue, currentValue) =>
                renderValue
                  ? renderValue(formattedValue, currentValue)
                  : formattedValue
              }
            </BaseProgress.Value>
          )}
        </div>
      )}
      <BaseProgress.Track className="dn-base-ui-progress-track">
        <BaseProgress.Indicator className="dn-base-ui-progress-indicator" />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}

Progress.displayName = "Progress";
