import * as React from "react";
import { arc, pie } from "d3";
import { CHART_WIDTH, ChartFrame, SPARK_HEIGHT } from "./ChartFrame";
import { ChartTooltip, useChartTooltip } from "./ChartTooltip";
import type { ValueChartProps } from "./chartTypes";

export type PieChartProps = ValueChartProps & { variant?: "doughnut" | "pie" };

export function PieChart({
  data,
  variant = "doughnut",
  ...props
}: PieChartProps) {
  const height = props.spark ? SPARK_HEIGHT : (props.height ?? 240);
  const densitySize = props["density-size"] ?? "sm";
  const emphasis = props.emphasis ?? "secondary";
  const { tooltip, hideTooltip, showTooltip } = useChartTooltip();
  if (data.length === 0)
    return <ChartFrame {...props} emptyMessage="No data available." />;
  if (
    !data.every((datum) => Number.isFinite(datum.value) && datum.value >= 0) ||
    data.every((datum) => datum.value === 0)
  )
    return <ChartFrame {...props} emptyMessage="Chart data is invalid." />;
  const radius = Math.min(CHART_WIDTH, height) / 2 - 8;
  const slices = pie<(typeof data)[number]>().value((datum) => datum.value)(
    data,
  );
  const path = arc<(typeof slices)[number]>()
    .innerRadius(variant === "doughnut" ? radius * 0.6 : 0)
    .outerRadius(radius);
  return (
    <ChartFrame {...props}>
      <svg
        aria-label={props["aria-label"]}
        className="dn-base-ui-chart-svg"
        height={height}
        role="img"
        viewBox={`0 0 ${CHART_WIDTH} ${height}`}
      >
        <g transform={`translate(${CHART_WIDTH / 2}, ${height / 2})`}>
          {slices.map((slice, index) => {
            const label = `${slice.data.label}: ${slice.data.value.toLocaleString()}`;
            return (
              <path
                aria-label={label}
                className="dn-base-ui-chart-mark"
                d={path(slice) ?? undefined}
                data-dn-chart-mark="pie"
                data-dn-chart-slice={index + 1}
                key={slice.data.label}
                role="img"
                tabIndex={0}
                onBlur={hideTooltip}
                onFocus={(event) => showTooltip(label, event)}
                onMouseEnter={(event) => showTooltip(label, event)}
                onMouseLeave={hideTooltip}
              />
            );
          })}
        </g>
      </svg>
      <ChartTooltip
        densitySize={densitySize}
        emphasis={emphasis}
        tooltip={tooltip}
      />
    </ChartFrame>
  );
}
