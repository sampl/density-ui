import type { CartesianChartProps } from "./chartTypes";
import { CartesianChart } from "./CartesianChart";

export type LineChartProps = CartesianChartProps;
export function LineChart(props: LineChartProps) {
  return <CartesianChart {...props} kind="line" />;
}
