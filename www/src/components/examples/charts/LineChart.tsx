import { formatPoints, type ChartPoint } from "./chartGeometry";

type LineChartProps = {
  points: readonly ChartPoint[];
};

export function LineChart({ points }: LineChartProps) {
  return (
    <polyline
      fill="none"
      points={formatPoints(points)}
      stroke="var(--dn-color-accent)"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3"
    />
  );
}
