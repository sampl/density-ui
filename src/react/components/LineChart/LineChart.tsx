import type {
  CartesianChartProps,
  ChartAnimationProps,
} from "../../charts/shared/chartTypes";
import { CartesianChart } from "../../charts/shared/CartesianChart";

export type LineChartProps = CartesianChartProps & ChartAnimationProps;
export function LineChart(props: LineChartProps) {
  return <CartesianChart {...props} kind="line" />;
}
