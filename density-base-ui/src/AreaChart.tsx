import type { CartesianChartProps, ChartAnimationProps } from "./chartTypes";
import { CartesianChart } from "./CartesianChart";

export type AreaChartProps = CartesianChartProps & ChartAnimationProps;
export function AreaChart(props: AreaChartProps) {
  return <CartesianChart {...props} kind="area" />;
}
