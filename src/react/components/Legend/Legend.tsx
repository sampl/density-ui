import { densityColors, type DensitySize } from "../../../core/index";
import * as React from "react";
import { getChartColor } from "../../charts/shared/chartColors";
import type { ChartColor } from "../../charts/shared/chartTypes";
import { Indicator, type IndicatorStyle } from "../Indicator/Indicator";
import { Text } from "../Text/Text";
import "./Legend.css";

export type LegendSize = DensitySize;
export type LegendStyle = IndicatorStyle;
export type LegendOrientation = "horizontal" | "vertical";

export type LegendItem = {
  color: ChartColor;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
};

export type LegendProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  items: LegendItem[];
  size?: LegendSize;
  legendStyle?: LegendStyle;
  orientation?: LegendOrientation;
};

const STEP_DOWN_SIZE: Record<DensitySize, DensitySize> = {
  "2xs": "2xs",
  xs: "2xs",
  sm: "xs",
  md: "sm",
  lg: "md",
  xl: "lg",
  "2xl": "xl",
  "3xl": "2xl",
};

function getStepDownSize(size: DensitySize | undefined): DensitySize {
  return STEP_DOWN_SIZE[size ?? "md"];
}

export const Legend = React.forwardRef<HTMLDivElement, LegendProps>(
  function Legend(
    {
      className,
      items,
      legendStyle = "swatch",
      orientation = "horizontal",
      size,
      ...legendProps
    },
    ref,
  ) {
    const titleSize = getStepDownSize(size);
    const subtitleSize = getStepDownSize(titleSize);
    const legendClassName = className
      ? `dn-base-ui-legend ${className}`
      : "dn-base-ui-legend";

    return (
      <div
        ref={ref}
        className={legendClassName}
        data-dn-legend-orientation={orientation}
        data-dn-size={size}
        {...legendProps}
      >
        {items.map((item, index) => (
          <div className="dn-base-ui-legend-item" key={index}>
            <Indicator
              className="dn-base-ui-legend-indicator"
              color={densityColors.find((color) => color === item.color)}
              data-dn-legend-color={item.color}
              style={
                {
                  "--dn-chart-color": getChartColor(item.color),
                } as React.CSSProperties
              }
              indicatorStyle={legendStyle}
              size={size}
            />
            <span className="dn-base-ui-legend-item-content">
              <Text className="dn-base-ui-legend-item-title" size={titleSize}>
                {item.title}
              </Text>
              {item.subtitle != null ? (
                <Text
                  className="dn-base-ui-legend-item-subtitle"
                  emphasis="secondary"
                  size={subtitleSize}
                >
                  {" "}
                  {item.subtitle}
                </Text>
              ) : null}
            </span>
          </div>
        ))}
      </div>
    );
  },
);

Legend.displayName = "Legend";
