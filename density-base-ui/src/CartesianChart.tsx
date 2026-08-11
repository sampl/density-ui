import * as React from "react";
import { area, line } from "d3";
import { ChartAxes } from "./ChartAxes";
import { CHART_WIDTH, ChartFrame, SPARK_HEIGHT } from "./ChartFrame";
import { ChartTooltip, useChartTooltip } from "./ChartTooltip";
import { getCartesianXScale, getYScale } from "./chartScales";
import type { CartesianChartProps } from "./chartTypes";

const MARGIN = { bottom: 28, left: 38, right: 8, top: 8 };
type CartesianKind = "area" | "line" | "scatter";

export function CartesianChart({
  data,
  kind,
  ...props
}: CartesianChartProps & { kind: CartesianKind }) {
  const spark = props.spark ?? false;
  const densitySize = props["density-size"] ?? "sm";
  const emphasis = props.emphasis ?? "secondary";
  const height = spark ? SPARK_HEIGHT : (props.height ?? 240);
  const plotHeight = height - (spark ? 0 : MARGIN.top + MARGIN.bottom);
  const plotWidth = CHART_WIDTH - (spark ? 0 : MARGIN.left + MARGIN.right);
  const xScale = getCartesianXScale(data, plotWidth);
  const yScale = getYScale(
    data.map((datum) => datum.y),
    plotHeight,
  );
  const { tooltip, hideTooltip, showTooltip } = useChartTooltip();

  if (data.length === 0)
    return <ChartFrame {...props} emptyMessage="No data available." />;
  if (xScale == null || yScale == null)
    return <ChartFrame {...props} emptyMessage="Chart data is invalid." />;

  const x = (datum: (typeof data)[number]) => {
    const value = xScale(datum.x as never);
    return typeof value === "number"
      ? value + ("bandwidth" in xScale ? xScale.bandwidth() / 2 : 0)
      : 0;
  };
  const pathLine = line<(typeof data)[number]>()
    .x(x)
    .y((datum) => yScale(datum.y))(data);
  const pathArea = area<(typeof data)[number]>()
    .x(x)
    .y0(yScale(0))
    .y1((datum) => yScale(datum.y))(data);
  const format = (datum: (typeof data)[number]) =>
    `${datum.label ?? String(datum.x)}: ${datum.y.toLocaleString()}`;

  return (
    <ChartFrame {...props}>
      <svg
        aria-label={props["aria-label"]}
        className="dn-base-ui-chart-svg"
        height={height}
        preserveAspectRatio="none"
        role="img"
        viewBox={`0 0 ${CHART_WIDTH} ${height}`}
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
          {kind === "area" ? (
            <path className="dn-base-ui-chart-area" d={pathArea ?? undefined} />
          ) : null}
          {kind !== "scatter" ? (
            <path className="dn-base-ui-chart-line" d={pathLine ?? undefined} />
          ) : null}
          {data.map((datum, index) => (
            <circle
              aria-label={format(datum)}
              className="dn-base-ui-chart-mark"
              cx={x(datum)}
              cy={yScale(datum.y)}
              data-dn-chart-mark={kind}
              key={index}
              r={kind === "scatter" ? 4 : 3}
              role="img"
              tabIndex={0}
              onBlur={hideTooltip}
              onFocus={(event) => showTooltip(format(datum), event)}
              onMouseEnter={(event) => showTooltip(format(datum), event)}
              onMouseLeave={hideTooltip}
            />
          ))}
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
