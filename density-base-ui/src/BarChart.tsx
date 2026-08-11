import * as React from "react";
import { scaleBand } from "d3";
import { ChartAxes } from "./ChartAxes";
import { ChartFrame, SPARK_HEIGHT } from "./ChartFrame";
import { ChartTooltip, useChartTooltip } from "./ChartTooltip";
import { getYScale } from "./chartScales";
import type { ValueChartProps } from "./chartTypes";

const MARGIN = { bottom: 28, left: 38, right: 8, top: 8 };
export type BarChartProps = ValueChartProps;

export function BarChart({ data, ...props }: BarChartProps) {
  const spark = props.spark ?? false;
  const densitySize = props["size"] ?? "sm";
  const emphasis = props.emphasis ?? "secondary";
  const fallbackHeight = spark ? SPARK_HEIGHT : (props.height ?? 240);
  const fallbackPlotHeight =
    fallbackHeight - (spark ? 0 : MARGIN.top + MARGIN.bottom);
  const yScale = getYScale(
    data.map((datum) => datum.value),
    fallbackPlotHeight,
  );
  const { tooltip, hideTooltip, showTooltip } = useChartTooltip();
  if (data.length === 0)
    return <ChartFrame {...props} emptyMessage="No data available." />;
  if (yScale == null)
    return <ChartFrame {...props} emptyMessage="Chart data is invalid." />;
  return (
    <ChartFrame
      {...props}
      renderChart={({ height, width }) => {
        const plotHeight = Math.max(
          1,
          height - (spark ? 0 : MARGIN.top + MARGIN.bottom),
        );
        const plotWidth = Math.max(
          1,
          width - (spark ? 0 : MARGIN.left + MARGIN.right),
        );
        const xScale = scaleBand()
          .domain(data.map((datum) => datum.label))
          .range([0, plotWidth])
          .padding(0.2);
        const yScale = getYScale(
          data.map((datum) => datum.value),
          plotHeight,
        )!;
        return (
          <svg
            aria-label={props["aria-label"]}
            className="dn-base-ui-chart-svg"
            height={height}
            role="img"
            viewBox={`0 0 ${width} ${height}`}
          >
            <g
              transform={`translate(${spark ? 0 : MARGIN.left}, ${spark ? 0 : MARGIN.top})`}
            >
              {!spark ? (
                <ChartAxes
                  densitySize={densitySize}
                  emphasis={emphasis}
                  height={plotHeight}
                  width={plotWidth}
                  xScale={xScale}
                  yScale={yScale}
                />
              ) : null}
              {data.map((datum) => (
                <rect
                  aria-label={`${datum.label}: ${datum.value.toLocaleString()}`}
                  className="dn-base-ui-chart-mark"
                  data-dn-chart-mark="bar"
                  height={Math.max(0, yScale(0) - yScale(datum.value))}
                  key={datum.label}
                  role="img"
                  tabIndex={0}
                  width={xScale.bandwidth()}
                  x={xScale(datum.label)}
                  y={Math.min(yScale(0), yScale(datum.value))}
                  onBlur={hideTooltip}
                  onFocus={(event) =>
                    showTooltip(
                      `${datum.label}: ${datum.value.toLocaleString()}`,
                      event,
                    )
                  }
                  onMouseEnter={(event) =>
                    showTooltip(
                      `${datum.label}: ${datum.value.toLocaleString()}`,
                      event,
                    )
                  }
                  onMouseLeave={hideTooltip}
                />
              ))}
            </g>
          </svg>
        );
      }}
    >
      <ChartTooltip
        densitySize={densitySize}
        emphasis={emphasis}
        tooltip={tooltip}
      />
    </ChartFrame>
  );
}
