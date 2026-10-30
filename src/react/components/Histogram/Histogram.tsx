import * as React from "react";
import { scaleLinear } from "d3";
import { ChartAxes } from "../../charts/shared/ChartAxes";
import { ChartFrame } from "../../charts/shared/ChartFrame";
import {
  ChartTooltip,
  useChartTooltip,
} from "../../charts/shared/ChartTooltip";
import { getYScale } from "../../charts/shared/chartScales";
import type {
  ChartAnimationProps,
  ChartProps,
} from "../../charts/shared/chartTypes";

export type HistogramProps = ChartProps &
  ChartAnimationProps & {
    data: number[];
  };
const MARGIN = { bottom: 28, left: 38, right: 8, top: 8 };

export function Histogram({
  data,
  animate: shouldAnimate = false,
  ...props
}: HistogramProps) {
  const spark = props.spark ?? false;
  const densitySize = props["size"];
  const emphasis = props.emphasis;
  const { tooltip, hideTooltip, showTooltip } = useChartTooltip();
  if (data.length === 0)
    return <ChartFrame {...props} emptyMessage="No data available." />;
  if (!data.every(Number.isFinite))
    return <ChartFrame {...props} emptyMessage="Chart data is invalid." />;
  const minimum = Math.min(...data);
  const maximum = Math.max(...data);
  const domain: [number, number] =
    minimum === maximum ? [minimum - 1, maximum + 1] : [minimum, maximum];
  const observationCounts = Array.from(
    data.reduce((counts, datum) => {
      counts.set(datum, (counts.get(datum) ?? 0) + 1);
      return counts;
    }, new Map<number, number>()),
  );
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
          observationCounts.map(([, count]) => count),
          plotHeight,
        )!;
        const barWidth = Math.min(
          4,
          Math.max(1, plotWidth / observationCounts.length / 2),
        );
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
                  showXAxisLabels={false}
                />
              ) : null}
              {observationCounts.map(([datum, count], index) => {
                const label = datum.toLocaleString();
                const value = count.toLocaleString();
                return (
                  <rect
                    aria-label={`${label}: ${value}`}
                    className={
                      shouldAnimate
                        ? "dn-base-ui-chart-mark dn-base-ui-chart-reveal-from-bottom"
                        : "dn-base-ui-chart-mark"
                    }
                    data-dn-chart-mark="histogram"
                    height={yScale(0) - yScale(count)}
                    key={index}
                    role="img"
                    tabIndex={0}
                    width={barWidth}
                    x={xScale(datum) - barWidth / 2}
                    y={yScale(count)}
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
