import { format, scaleBand, scaleLinear, scaleTime } from "d3";
import type { DensitySize } from "density-css/contract";
import { getCategoricalTickValues, getTickCount } from "./chartTicks";
import type { ChartEmphasis } from "./chartTypes";

export type ChartAxisScale =
  | { kind: "linear"; domain: [number, number] }
  | { kind: "time"; domain: [Date, Date] }
  | { kind: "band"; domain: string[] };

export type ChartAxisProps = {
  /** Which edge of the plot this axis represents. */
  orientation: "bottom" | "left";
  /** A Density-owned scale description; never a raw D3 scale object. */
  scale: ChartAxisScale;
  /** Measured pixel length along this axis's own dimension. */
  length: number;
  /** Measured pixel length of the plot's other dimension, used to draw gridlines across it. */
  crossLength: number;
  format?: (value: Date | number | string) => string;
  showLabels?: boolean;
  showGrid?: boolean;
  densitySize?: DensitySize;
  emphasis?: ChartEmphasis;
};

function buildScale(
  scale: ChartAxisScale,
  length: number,
  orientation: "bottom" | "left",
) {
  // Left axes plot numbers/dates bottom-to-top, so larger values land at a
  // smaller pixel y — an inverted range, same as chartScales.ts's getYScale.
  const range: [number, number] =
    orientation === "left" ? [length, 0] : [0, length];
  if (scale.kind === "linear")
    return scaleLinear().domain(scale.domain).range(range);
  if (scale.kind === "time")
    return scaleTime().domain(scale.domain).range(range);
  return scaleBand<string>()
    .domain(scale.domain)
    .range([0, length])
    .padding(0.2);
}

function defaultFormat(value: Date | number | string) {
  if (value instanceof Date) return value.toLocaleDateString();
  if (typeof value === "number") return format("~s")(value);
  return String(value);
}

export function ChartAxis({
  orientation,
  scale,
  length,
  crossLength,
  format: formatTick = defaultFormat,
  showLabels = true,
  showGrid = true,
  densitySize,
  emphasis,
}: ChartAxisProps) {
  const builtScale = buildScale(scale, length, orientation);
  const isBand = scale.kind === "band";
  const isLeft = orientation === "left";
  const tickValues: (Date | number | string)[] = isBand
    ? getCategoricalTickValues(scale.domain, length)
    : (builtScale as ReturnType<typeof scaleLinear>).ticks(
        getTickCount(length),
      );

  return (
    <g className="dn-base-ui-chart-axis-group">
      {/* Left axes render ticks and gridlines only, matching every built-in chart's look (only the bottom edge gets a solid baseline). */}
      {!isLeft ? (
        <line
          className="dn-base-ui-chart-axis"
          x1={0}
          x2={length}
          y1={crossLength}
          y2={crossLength}
        />
      ) : null}
      {tickValues.map((tick) => {
        const scaled = builtScale(tick as never);
        const position =
          typeof scaled === "number"
            ? scaled +
              (isBand
                ? (
                    builtScale as ReturnType<typeof scaleBand<string>>
                  ).bandwidth() / 2
                : 0)
            : 0;
        return (
          <g key={String(tick)}>
            {showGrid ? (
              isLeft ? (
                <line
                  className="dn-base-ui-chart-grid"
                  x1={0}
                  x2={crossLength}
                  y1={position}
                  y2={position}
                />
              ) : (
                <line
                  className="dn-base-ui-chart-grid"
                  x1={position}
                  x2={position}
                  y1={0}
                  y2={crossLength}
                />
              )
            ) : null}
            {showLabels ? (
              <text
                className="dn-base-ui-chart-axis-label"
                data-dn-emphasis={emphasis}
                data-dn-size={densitySize}
                dominantBaseline={isLeft ? "middle" : undefined}
                textAnchor={isLeft ? "end" : "middle"}
                x={isLeft ? -8 : position}
                y={isLeft ? position : crossLength + 18}
              >
                {formatTick(tick)}
              </text>
            ) : null}
          </g>
        );
      })}
    </g>
  );
}
