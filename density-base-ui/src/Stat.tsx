import * as React from "react";
import type { DensitySize } from "density-css/contract";

export type StatSize = DensitySize;

export type StatProps = React.HTMLAttributes<HTMLSpanElement> & {
  label?: string;
  unit?: string;
  value: string;
  "density-size"?: StatSize;
};

export const Stat = React.forwardRef<HTMLSpanElement, StatProps>(
  (props, ref) => {
    const {
      label,
      unit,
      value,
      "density-size": size = "md",
      ...statProps
    } = props;

    return (
      <span ref={ref} data-dn-size={size} {...statProps}>
        {label != null ? <span>{label}</span> : null}
        <span data-dn-presentation="number">{value}</span>
        {unit != null ? <span>{unit}</span> : null}
      </span>
    );
  },
);

Stat.displayName = "Stat";
