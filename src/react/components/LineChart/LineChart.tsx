import type { TrendChartProps } from "../../charts/shared/chartTypes";
import { CartesianChart } from "../../charts/shared/CartesianChart";

export type LineChartProps = TrendChartProps;
export function LineChart(props: LineChartProps) {
  return <CartesianChart {...props} kind="line" />;
}
