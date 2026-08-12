import { format, type ScaleLinear } from "d3";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import type { CartesianScale } from "./chartScales";

const CHART_AXIS_LABEL_SIZE_BY_DENSITY_SIZE: Record<DensitySize, DensitySize> =
  {
    "2xl": "xl",
    "2xs": "2xs",
    "3xl": "2xl",
    lg: "md",
    md: "sm",
    sm: "xs",
    xl: "lg",
    xs: "2xs",
  };

export function getChartAxisLabelSize(size: DensitySize | undefined) {
  return size == null ? undefined : CHART_AXIS_LABEL_SIZE_BY_DENSITY_SIZE[size];
}

export function ChartAxes({
  densitySize,
  emphasis,
  height,
  width,
  xScale,
  yScale,
}: {
  densitySize?: DensitySize;
  emphasis?: DensityEmphasis;
  height: number;
  width: number;
  xScale: CartesianScale;
  yScale: ScaleLinear<number, number>;
}) {
  const xTicks = "bandwidth" in xScale ? xScale.domain() : xScale.ticks(5);
  const axisLabelSize = getChartAxisLabelSize(densitySize);
  return (
    <g className="dn-base-ui-chart-axes">
      {yScale.ticks(4).map((tick: number) => (
        <g key={tick}>
          <line
            className="dn-base-ui-chart-grid"
            x1={0}
            x2={width}
            y1={yScale(tick)}
            y2={yScale(tick)}
          />
          <text
            data-dn-emphasis={emphasis}
            data-dn-presentation="label"
            data-dn-size={axisLabelSize}
            x={-8}
            y={yScale(tick)}
            textAnchor="end"
            dominantBaseline="middle"
          >
            {format("~s")(tick)}
          </text>
        </g>
      ))}
      <line
        className="dn-base-ui-chart-axis"
        x1={0}
        x2={width}
        y1={height}
        y2={height}
      />
      {xTicks.map((tick) => {
        const scaled = xScale(tick as never);
        const x =
          typeof scaled === "number"
            ? scaled + ("bandwidth" in xScale ? xScale.bandwidth() / 2 : 0)
            : 0;
        return (
          <text
            data-dn-emphasis={emphasis}
            data-dn-presentation="label"
            data-dn-size={axisLabelSize}
            key={String(tick)}
            x={x}
            y={height + 18}
            textAnchor="middle"
          >
            {tick instanceof Date ? tick.toLocaleDateString() : String(tick)}
          </text>
        );
      })}
    </g>
  );
}
