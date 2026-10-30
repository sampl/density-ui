import type { CartesianChartProps } from "../../charts/shared/chartTypes";
import { CartesianChart } from "../../charts/shared/CartesianChart";

export type ScatterPlotProps = CartesianChartProps;
export function ScatterPlot(props: ScatterPlotProps) {
  return <CartesianChart {...props} kind="scatter" />;
}
