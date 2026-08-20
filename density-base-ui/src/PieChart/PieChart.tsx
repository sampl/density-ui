import * as React from "react";
import { arc, pie } from "d3";
import { ChartFrame } from "../charts/shared/ChartFrame";
import { ChartTooltip, useChartTooltip } from "../charts/shared/ChartTooltip";
import type { ValueChartProps } from "../charts/shared/chartTypes";

export type PieChartProps = Omit<ValueChartProps, "color"> & {
  variant?: "doughnut" | "pie";
};

export function PieChart({
  data,
  variant = "doughnut",
  ...props
}: PieChartProps) {
  const densitySize = props["size"];
  const emphasis = props.emphasis;
  const { tooltip, hideTooltip, showTooltip } = useChartTooltip();
  if (data.length === 0)
    return <ChartFrame {...props} emptyMessage="No data available." />;
  if (
    !data.every((datum) => Number.isFinite(datum.value) && datum.value >= 0) ||
    data.every((datum) => datum.value === 0)
  )
    return <ChartFrame {...props} emptyMessage="Chart data is invalid." />;
  return (
    <ChartFrame
      {...props}
      renderChart={({ height, width }) => {
        const radius = Math.max(0, Math.min(width, height) / 2 - 8);
        const slices = pie<(typeof data)[number]>()
          .value((datum) => datum.value)
          .padAngle(radius > 0 ? 1 / radius : 0)(data);
        const path = arc<(typeof slices)[number]>()
          .innerRadius(variant === "doughnut" ? radius * 0.6 : 0)
          .outerRadius(radius);
        return (
          <svg
            aria-label={props["aria-label"]}
            className="dn-base-ui-chart-svg"
            height={height}
            role="img"
            viewBox={`0 0 ${width} ${height}`}
          >
            <g transform={`translate(${width / 2}, ${height / 2})`}>
              {slices.map((slice, index) => {
                const value = slice.data.value.toLocaleString();
                const label = `${slice.data.label}: ${value}`;
                return (
                  <path
                    aria-label={label}
                    className="dn-base-ui-chart-mark"
                    d={path(slice) ?? undefined}
                    data-dn-chart-mark="pie"
                    data-dn-chart-slice={index + 1}
                    key={slice.data.label}
                    role="img"
                    style={
                      {
                        fill: `var(--dn-color-chart-series-${(index % 6) + 1})`,
                      } as React.CSSProperties
                    }
                    tabIndex={0}
                    onBlur={hideTooltip}
                    onFocus={(event) =>
                      showTooltip({ label: slice.data.label, value }, event)
                    }
                    onMouseEnter={(event) =>
                      showTooltip({ label: slice.data.label, value }, event)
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
