import * as React from "react";
import { arc, pie } from "d3";
import {
  getCategoricalChartColor,
  getChartColor,
} from "../../charts/shared/chartColors";
import { ChartFrame } from "../../charts/shared/ChartFrame";
import {
  ChartTooltip,
  useChartTooltip,
} from "../../charts/shared/ChartTooltip";
import type { ValueChartProps } from "../../charts/shared/chartTypes";

export type PieChartProps = Omit<ValueChartProps, "color">;

export function PieChart({ data, spark = false, ...props }: PieChartProps) {
  const densitySize = props["size"];
  const emphasis = props.emphasis;
  const padding = spark ? undefined : props.padding;
  const { tooltip, hideTooltip, showTooltip } = useChartTooltip();
  if (data.length === 0)
    return (
      <ChartFrame
        {...props}
        emptyMessage="No data available."
        padding={padding}
        spark={spark}
      />
    );
  if (
    !data.every((datum) => Number.isFinite(datum.value) && datum.value >= 0) ||
    data.every((datum) => datum.value === 0)
  )
    return (
      <ChartFrame
        {...props}
        emptyMessage="Chart data is invalid."
        padding={padding}
        spark={spark}
      />
    );
  return (
    <ChartFrame
      {...props}
      padding={padding}
      renderChart={({ height, width }) => {
        const radius = Math.max(0, Math.min(width, height) / 2);
        const slices = pie<(typeof data)[number]>()
          .value((datum) => datum.value)
          .padAngle(radius > 0 ? 1 / radius : 0)(data);
        const path = arc<(typeof slices)[number]>()
          .innerRadius(radius * 0.6)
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
                    style={{
                      fill: getChartColor(getCategoricalChartColor(index)),
                    }}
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
      spark={spark}
    >
      <ChartTooltip
        densitySize={densitySize}
        emphasis={emphasis}
        tooltip={tooltip}
      />
    </ChartFrame>
  );
}
