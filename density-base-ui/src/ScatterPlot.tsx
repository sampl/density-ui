import type { CartesianChartProps } from "./chartTypes";
import { CartesianChart } from "./CartesianChart";

export type ScatterPlotProps = CartesianChartProps;
export function ScatterPlot(props: ScatterPlotProps) {
  return <CartesianChart {...props} kind="scatter" />;
}
