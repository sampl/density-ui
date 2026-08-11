import * as React from "react";
import { bin, scaleLinear } from "d3";
import { getChartAxisLabelSize } from "./ChartAxes";
import { ChartFrame } from "./ChartFrame";
import { ChartTooltip, useChartTooltip } from "./ChartTooltip";
import { getYScale } from "./chartScales";
import type { ChartProps } from "./chartTypes";

export type HistogramProps = ChartProps & { data: number[] };
const MARGIN = { bottom: 28, left: 38, right: 8, top: 8 };

export function Histogram({ data, ...props }: HistogramProps) {
  const spark = props.spark ?? false;
  const densitySize = props["size"] ?? "sm";
  const emphasis = props.emphasis ?? "secondary";
  const axisLabelSize = getChartAxisLabelSize(densitySize);
  const { tooltip, hideTooltip, showTooltip } = useChartTooltip();
  if (data.length === 0)
    return <ChartFrame {...props} emptyMessage="No data available." />;
  if (!data.every(Number.isFinite))
    return <ChartFrame {...props} emptyMessage="Chart data is invalid." />;
  const minimum = Math.min(...data);
  const maximum = Math.max(...data);
  const domain: [number, number] =
    minimum === maximum ? [minimum - 1, maximum + 1] : [minimum, maximum];
  const bins = bin<number, number>().domain(domain).thresholds(10)(data);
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
        const xScale = scaleLinear().domain(domain).range([0, plotWidth]);
        const yScale = getYScale(
          bins.map((value) => value.length),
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
                <>
                  <line
                    className="dn-base-ui-chart-axis"
                    x1={0}
                    x2={plotWidth}
                    y1={plotHeight}
                    y2={plotHeight}
                  />
                  {yScale.ticks(4).map((tick) => (
                    <g key={tick}>
                      <line
                        className="dn-base-ui-chart-grid"
                        x1={0}
                        x2={plotWidth}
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
                      >
                        {tick}
                      </text>
                    </g>
                  ))}
                </>
              ) : null}
              {bins.map((bucket, index) => {
                const start = bucket.x0 ?? 0;
                const end = bucket.x1 ?? start;
                const label = `${start.toLocaleString()}–${end.toLocaleString()}`;
                const value = bucket.length.toLocaleString();
                return (
                  <rect
                    aria-label={`${label}: ${value}`}
                    className="dn-base-ui-chart-mark"
                    data-dn-chart-mark="histogram"
                    height={yScale(0) - yScale(bucket.length)}
                    key={index}
                    role="img"
                    tabIndex={0}
                    width={Math.max(0, xScale(end) - xScale(start) - 1)}
                    x={xScale(start)}
                    y={yScale(bucket.length)}
                    onBlur={hideTooltip}
                    onFocus={(event) => showTooltip({ label, value }, event)}
                    onMouseEnter={(event) =>
                      showTooltip({ label, value }, event)
                    }
                    onMouseLeave={hideTooltip}
                  />
                );
              })}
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
