import type { CartesianChartProps } from "./chartTypes";
import { CartesianChart } from "./CartesianChart";

export type AreaChartProps = CartesianChartProps;
export function AreaChart(props: AreaChartProps) {
  return <CartesianChart {...props} kind="area" />;
}
