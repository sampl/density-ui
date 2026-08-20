import * as React from "react";
import { NumberAnimation } from "../NumberAnimation/NumberAnimation";
import type { DensityEmphasis, DensitySize } from "density-css/contract";

export type StatSize = DensitySize;
export type StatEmphasis = Extract<DensityEmphasis, "primary" | "secondary">;
export type StatOrientation = "horizontal" | "vertical";

export type StatProps = React.HTMLAttributes<HTMLSpanElement> & {
  animationKey?: React.Key;
  animate?: boolean;
  label?: string;
  monospace?: boolean;
  orientation?: StatOrientation;
  unit?: string;
  value: number | string;
  emphasis?: StatEmphasis;
  size?: StatSize;
};

export const Stat = React.forwardRef<HTMLSpanElement, StatProps>(
  (props, ref) => {
    const {
      animationKey,
      animate: shouldAnimate = false,
      label,
      monospace = false,
      orientation = "horizontal",
      unit,
      value,
      emphasis,
      size,
      style,
      ...statProps
    } = props;
    return (
      <span
        ref={ref}
        data-dn-emphasis={emphasis}
        data-dn-orientation={orientation}
        data-dn-size={size}
        style={{
          display: "inline-flex",
          alignItems: orientation === "vertical" ? "flex-start" : "baseline",
          flexDirection: orientation === "vertical" ? "column" : "row",
          gap:
            orientation === "vertical"
              ? "calc(var(--dn-size-current-gap) * 0.25)"
              : "calc(var(--dn-size-current-gap) * 0.5)",
          ...style,
        }}
        {...statProps}
      >
        {label != null ? (
          <span
            data-dn-emphasis="secondary"
            data-dn-presentation="label"
            data-dn-size={orientation === "vertical" ? "sm" : undefined}
          >
            {label}
          </span>
        ) : null}
        <span
          data-dn-stat-value-group
          style={{
            alignItems: "baseline",
            display: "inline-flex",
            gap: "calc(var(--dn-size-current-gap) * 0.5)",
            whiteSpace: "nowrap",
          }}
        >
          <span
            data-dn-emphasis={emphasis}
            data-dn-font-family={monospace ? "mono" : undefined}
            data-dn-presentation="number"
          >
            {typeof value === "number" ? (
              <NumberAnimation
                animationKey={animationKey}
                animate={shouldAnimate}
                value={value}
              />
            ) : (
              value
            )}
          </span>
          {unit != null ? (
            <span data-dn-emphasis={emphasis} data-dn-presentation="label">
              {unit}
            </span>
          ) : null}
        </span>
      </span>
    );
  },
);

Stat.displayName = "Stat";
