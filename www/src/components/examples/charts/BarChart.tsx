import { getBarX, getBarY } from "./chartGeometry";

type BarChartProps = {
  barWidth: number;
  baselineY: number;
  gap: number;
  values: readonly number[];
  x: number;
};

export function BarChart({
  barWidth,
  baselineY,
  gap,
  values,
  x,
}: BarChartProps) {
  return values.map((value, index) => (
    <rect
      fill="var(--dn-color-chart-series-1)"
      height={value}
      key={index}
      opacity="0.82"
      width={barWidth}
      x={getBarX(index, x, barWidth, gap)}
      y={getBarY(value, baselineY)}
    />
  ));
}
