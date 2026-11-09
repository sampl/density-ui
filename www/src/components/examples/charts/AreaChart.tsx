import { formatAreaPoints, type ChartPoint } from "./chartGeometry";

type AreaChartProps = {
  baselineY: number;
  points: readonly ChartPoint[];
};

export function AreaChart({ baselineY, points }: AreaChartProps) {
  return (
    <polyline
      fill="var(--dn-color-depth--1)"
      opacity="0.7"
      points={formatAreaPoints(points, baselineY)}
      stroke="none"
    />
  );
}
