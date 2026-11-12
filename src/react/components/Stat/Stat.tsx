import * as React from "react";
import { AnimatedStatValue } from "./AnimatedStatValue";
import type {
  DensityColor,
  DensityEmphasis,
  DensityFontFamily,
  DensitySize,
} from "../../../core/index";
import "./Stat.css";

export type StatSize = DensitySize;
export type StatColor = DensityColor;
export type StatEmphasis = Extract<DensityEmphasis, "primary" | "secondary">;
export type StatOrientation = "horizontal" | "vertical";

export type StatProps = React.HTMLAttributes<HTMLSpanElement> & {
  animationKey?: React.Key;
  animate?: boolean;
  fontFamily?: DensityFontFamily;
  label?: string;
  monospace?: boolean;
  orientation?: StatOrientation;
  unit?: string;
  value: number | string;
  color?: StatColor;
  emphasis?: StatEmphasis;
  size?: StatSize;
};

export const Stat = React.forwardRef<HTMLSpanElement, StatProps>(
  (props, ref) => {
    const {
      animationKey,
      animate: shouldAnimate = false,
      fontFamily,
      label,
      monospace = false,
      orientation = "horizontal",
      unit,
      value,
      color,
      emphasis,
      size,
      style,
      ...statProps
    } = props;
    return (
      <span
        ref={ref}
        data-dn-color={color}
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
              : "calc(var(--dn-size-current-gap) * 0.75)",
          ...style,
        }}
        {...statProps}
      >
        {label != null ? (
          <span
            className="dn-base-ui-stat-label"
            data-dn-emphasis="secondary"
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
            className="dn-base-ui-stat-value"
            data-dn-emphasis={emphasis}
            data-dn-font-family={fontFamily ?? (monospace ? "mono" : undefined)}
          >
            {typeof value === "number" ? (
              <AnimatedStatValue
                animationKey={animationKey}
                animate={shouldAnimate}
                value={value}
              />
            ) : (
              value
            )}
          </span>
          {unit != null ? (
            <span className="dn-base-ui-stat-unit" data-dn-emphasis={emphasis}>
              {unit}
            </span>
          ) : null}
        </span>
      </span>
    );
  },
);

Stat.displayName = "Stat";
