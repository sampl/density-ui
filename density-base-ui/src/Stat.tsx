import * as React from "react";
import type { DensityEmphasis, DensitySize } from "density-css/contract";

export type StatSize = DensitySize;
export type StatEmphasis = Extract<DensityEmphasis, "primary" | "secondary">;
export type StatOrientation = "horizontal" | "vertical";

export type StatProps = React.HTMLAttributes<HTMLSpanElement> & {
  label?: string;
  orientation?: StatOrientation;
  unit?: string;
  value: string;
  "density-emphasis"?: StatEmphasis;
  "density-size"?: StatSize;
};

export const Stat = React.forwardRef<HTMLSpanElement, StatProps>(
  (props, ref) => {
    const {
      label,
      orientation = "horizontal",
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
        data-dn-orientation={orientation}
        data-dn-size={size}
        style={{
          color,
          display: "inline-flex",
          alignItems: orientation === "vertical" ? "flex-start" : "baseline",
          flexDirection: orientation === "vertical" ? "column" : "row",
          gap:
            orientation === "vertical"
              ? "calc(var(--dn-size-control-gap) * 0.25)"
              : "calc(var(--dn-size-control-gap) * 0.5)",
          ...style,
        }}
        {...statProps}
      >
        {label != null ? (
          <span
            data-dn-emphasis={emphasis}
            data-dn-presentation="label"
            data-dn-size={size}
          >
            {label}
          </span>
        ) : null}
        <span
          data-dn-stat-value-group
          style={{
            alignItems: "baseline",
            display: "inline-flex",
            gap: "calc(var(--dn-size-control-gap) * 0.5)",
            whiteSpace: "nowrap",
          }}
        >
          <span data-dn-presentation="number" data-dn-size={size}>
            {value}
          </span>
          {unit != null ? (
            <span
              data-dn-emphasis={emphasis}
              data-dn-presentation="label"
              data-dn-size={size}
            >
              {unit}
            </span>
          ) : null}
        </span>
      </span>
    );
  },
);

Stat.displayName = "Stat";
