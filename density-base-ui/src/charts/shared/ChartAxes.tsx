import type { ScaleLinear } from "d3";
import type { DensitySize } from "density-css/contract";
import { ChartAxis, type ChartAxisScale } from "./ChartAxis";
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
  const xDomain = xScale.domain();
  const xAxisScale: ChartAxisScale =
    "bandwidth" in xScale
      ? { domain: xDomain as string[], kind: "band" }
      : xDomain[0] instanceof Date
        ? { domain: xDomain as [Date, Date], kind: "time" }
        : { domain: xDomain as [number, number], kind: "linear" };

  return (
    <g className="dn-base-ui-chart-axes">
      <ChartAxis
        crossLength={width}
        densitySize={densitySize}
        emphasis={emphasis}
        length={height}
        orientation="left"
        scale={{ domain: yScale.domain() as [number, number], kind: "linear" }}
      />
      <ChartAxis
        crossLength={height}
        densitySize={densitySize}
        emphasis={emphasis}
        length={width}
        orientation="bottom"
        scale={xAxisScale}
        showLabels={showXAxisLabels}
      />
    </g>
  );
}
