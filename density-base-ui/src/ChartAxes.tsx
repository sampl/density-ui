import { format, type ScaleLinear } from "d3";
import type { DensitySize } from "density-css/contract";
import type { CartesianScale } from "./chartScales";
import type { ChartEmphasis } from "./chartTypes";

export function ChartAxes({
  densitySize,
  emphasis,
  height,
  width,
  xScale,
  yScale,
  showXAxisLabels = true,
}: {
  densitySize?: DensitySize;
  emphasis?: ChartEmphasis;
  height: number;
  width: number;
  xScale: CartesianScale;
  yScale: ScaleLinear<number, number>;
  showXAxisLabels?: boolean;
}) {
  const xTicks = "bandwidth" in xScale ? xScale.domain() : xScale.ticks(5);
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
            data-dn-size={densitySize}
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
      {showXAxisLabels
        ? xTicks.map((tick) => {
            const scaled = xScale(tick as never);
            const x =
              typeof scaled === "number"
                ? scaled + ("bandwidth" in xScale ? xScale.bandwidth() / 2 : 0)
                : 0;
            return (
              <text
                data-dn-emphasis={emphasis}
                data-dn-presentation="label"
                data-dn-size={densitySize}
                key={String(tick)}
                x={x}
                y={height + 18}
                textAnchor="middle"
              >
                {tick instanceof Date
                  ? tick.toLocaleDateString()
                  : String(tick)}
              </text>
            );
          })
        : null}
    </g>
  );
}
