import * as React from "react";
import { area, line } from "d3";
import { ChartAxes } from "./ChartAxes";
import { CHART_WIDTH, ChartFrame, SPARK_HEIGHT } from "./ChartFrame";
import { ChartPlot } from "./ChartPlot";
import { ChartTooltip, useChartTooltip } from "./ChartTooltip";
import { getCartesianXScale, getYScale } from "./chartScales";
import type { TrendChartProps } from "./chartTypes";

const MARGIN = { bottom: 28, left: 38, right: 8, top: 8 };
type CartesianKind = "area" | "line" | "scatter";

export function CartesianChart({
  data,
  animate: shouldAnimate = false,
  kind,
  scrubber,
  tooltip: shouldShowTooltip = true,
  yDomain: yDomainProp,
  ...props
}: TrendChartProps & { kind: CartesianKind }) {
  const areaGradientId = React.useId().replace(/:/g, "");
  const lineRef = React.useRef<SVGPathElement>(null);
  const [hoveredPoint, setHoveredPoint] = React.useState<number>();
  const [focusedPoint, setFocusedPoint] = React.useState<number>();
  const spark = props.spark ?? false;
  const isTrendChart = kind !== "scatter";
  const showScrubber = isTrendChart && (scrubber ?? !spark);
  const densitySize = props["size"];
  const emphasis = props.emphasis;
  // Spark charts are tiny trend indicators; a zero baseline flattens most of
  // their visible variation, so they always zoom to the observed data range.
  const yDomain = spark ? "data" : (yDomainProp ?? "zero");
  const fallbackHeight = spark ? SPARK_HEIGHT : (props.height ?? 240);
  const fallbackPlotHeight =
    fallbackHeight - (spark ? 0 : MARGIN.top + MARGIN.bottom);
  const fallbackPlotWidth =
    CHART_WIDTH - (spark ? 0 : MARGIN.left + MARGIN.right);
  const fallbackXScale = getCartesianXScale(data, fallbackPlotWidth);
  const yScale = getYScale(
    data.map((datum) => datum.y),
    fallbackPlotHeight,
    yDomain,
  );
  const { tooltip, hideTooltip, showTooltip } = useChartTooltip();

  if (data.length === 0)
    return <ChartFrame {...props} emptyMessage="No data available." />;
  if (fallbackXScale == null || yScale == null)
    return <ChartFrame {...props} emptyMessage="Chart data is invalid." />;
  const getAccessibleLabel = (datum: (typeof data)[number]) =>
    `${datum.label ?? String(datum.x)}: ${datum.y.toLocaleString()}`;
  const getTooltipValue = (datum: (typeof data)[number]) => ({
    label: datum.label ?? String(datum.x),
    value: datum.y.toLocaleString(),
  });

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
        const xScale = getCartesianXScale(data, plotWidth)!;
        const yScale = getYScale(
          data.map((datum) => datum.y),
          plotHeight,
          yDomain,
        )!;
        const plotLeft = spark ? 0 : MARGIN.left;
        const plotTop = spark ? 0 : MARGIN.top;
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
          .y0(yScale(yDomain === "data" ? yScale.domain()[0] : 0))
          .y1((datum) => yScale(datum.y))(data);
        const activeIndex = hoveredPoint ?? focusedPoint;
        const activeDatum =
          activeIndex === undefined ? undefined : data[activeIndex];
        const trendTooltip =
          shouldShowTooltip && activeDatum
            ? {
                ...getTooltipValue(activeDatum),
                x: plotLeft + x(activeDatum),
                y: plotTop + yScale(activeDatum.y),
              }
            : null;
        const svg = (
          <svg
            aria-label={props["aria-label"]}
            className="dn-base-ui-chart-svg"
            height={height}
            role="img"
            viewBox={`0 0 ${width} ${height}`}
          >
            {kind === "area" ? (
              <defs>
                <linearGradient
                  gradientUnits="userSpaceOnUse"
                  id={areaGradientId}
                  x1={0}
                  x2={0}
                  y1={plotTop}
                  y2={plotTop + plotHeight}
                >
                  <stop
                    offset="0%"
                    stopColor="var(--dn-chart-color, var(--dn-color-chart-series-1))"
                    stopOpacity={0.2}
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--dn-chart-color, var(--dn-color-chart-series-1))"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
            ) : null}
            <ChartPlot
              drawingLineRef={
                showScrubber && shouldAnimate ? lineRef : undefined
              }
              height={plotHeight}
              left={plotLeft}
              onHoveredPointChange={isTrendChart ? setHoveredPoint : undefined}
              points={
                isTrendChart && (showScrubber || shouldShowTooltip)
                  ? data.map((datum) => [x(datum), yScale(datum.y)])
                  : undefined
              }
              showScrubber={showScrubber}
              top={plotTop}
              width={plotWidth}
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
              {kind !== "scatter" ? (
                <g>
                  {kind === "area" ? (
                    <path
                      className="dn-base-ui-chart-area"
                      d={pathArea ?? undefined}
                      fill={`url(#${areaGradientId})`}
                    />
                  ) : null}
                  <path
                    ref={lineRef}
                    className={
                      shouldAnimate
                        ? "dn-base-ui-chart-line dn-base-ui-chart-line-drawing"
                        : "dn-base-ui-chart-line"
                    }
                    d={pathLine ?? undefined}
                    pathLength={shouldAnimate ? 1 : undefined}
                  />
                </g>
              ) : null}
              {data.map((datum, index) => (
                <circle
                  aria-label={getAccessibleLabel(datum)}
                  className="dn-base-ui-chart-mark"
                  cx={x(datum)}
                  cy={yScale(datum.y)}
                  data-dn-chart-mark={kind}
                  key={index}
                  r={kind === "scatter" ? 4 : 8}
                  role="img"
                  tabIndex={0}
                  onBlur={
                    isTrendChart
                      ? () => setFocusedPoint(undefined)
                      : hideTooltip
                  }
                  onFocus={(event) =>
                    isTrendChart
                      ? setFocusedPoint(index)
                      : showTooltip(getTooltipValue(datum), event)
                  }
                  onMouseEnter={
                    isTrendChart
                      ? undefined
                      : (event) => showTooltip(getTooltipValue(datum), event)
                  }
                  onMouseLeave={isTrendChart ? undefined : hideTooltip}
                />
              ))}
            </ChartPlot>
          </svg>
        );
        return isTrendChart ? (
          <div className="dn-base-ui-chart-trend-plot">
            {svg}
            <ChartTooltip
              densitySize={densitySize}
              emphasis={emphasis}
              tooltip={trendTooltip}
            />
          </div>
        ) : (
          svg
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
