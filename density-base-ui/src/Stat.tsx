import * as React from "react";
import type { DensityEmphasis, DensitySize } from "density-css/contract";

export type StatSize = DensitySize;
export type StatEmphasis = Extract<DensityEmphasis, "primary" | "secondary">;

export type StatProps = React.HTMLAttributes<HTMLSpanElement> & {
  label?: string;
  unit?: string;
  value: string;
  "density-emphasis"?: StatEmphasis;
  "density-size"?: StatSize;
};

export const Stat = React.forwardRef<HTMLSpanElement, StatProps>(
  (props, ref) => {
    const {
      label,
      unit,
      value,
      "density-emphasis": emphasis = "primary",
      "density-size": size = "md",
      style,
      ...statProps
    } = props;
    const color =
      emphasis === "secondary"
        ? "var(--dn-color-text-secondary)"
        : "var(--dn-color-text)";

    return (
      <span
        ref={ref}
        data-dn-emphasis={emphasis}
        data-dn-size={size}
        style={{ color, ...style }}
        {...statProps}
      >
        {label != null ? (
          <span data-dn-emphasis={emphasis} data-dn-presentation="label">
            {label}
          </span>
        ) : null}
        {label != null ? " " : null}
        <span data-dn-presentation="number">{value}</span>
        {unit != null ? " " : null}
        {unit != null ? (
          <span data-dn-emphasis={emphasis} data-dn-presentation="label">
            {unit}
          </span>
        ) : null}
      </span>
    );
  },
);

Stat.displayName = "Stat";
