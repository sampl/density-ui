import type { TrendChartProps } from "../../charts/shared/chartTypes";
import { CartesianChart } from "../../charts/shared/CartesianChart";

export type AreaChartProps = TrendChartProps;
export function AreaChart(props: AreaChartProps) {
  return <CartesianChart {...props} kind="area" />;
}
