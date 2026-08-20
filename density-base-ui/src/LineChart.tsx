import type { CartesianChartProps, ChartAnimationProps } from "./chartTypes";
import { CartesianChart } from "./CartesianChart";

export type LineChartProps = CartesianChartProps & ChartAnimationProps;
export function LineChart(props: LineChartProps) {
  return <CartesianChart {...props} kind="line" />;
}
