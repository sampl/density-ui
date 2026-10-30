import type { SharedChartProps } from "./shared";

export type ChartProps = SharedChartProps;

export function Chart({ color = "blue", data }: ChartProps) {
  return { color, data };
}
