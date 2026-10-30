import type {
  CartesianChartProps,
  ChartAnimationProps,
} from "../../charts/shared/chartTypes";
import { CartesianChart } from "../../charts/shared/CartesianChart";

export type AreaChartProps = CartesianChartProps & ChartAnimationProps;
export function AreaChart(props: AreaChartProps) {
  return <CartesianChart {...props} kind="area" />;
}
