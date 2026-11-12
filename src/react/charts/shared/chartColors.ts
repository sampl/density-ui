import type { ChartColor } from "./chartTypes";

const chartColorTokens: Record<ChartColor, string> = {
  "chart-1": "--dn-color-chart-series-1",
  "chart-2": "--dn-color-chart-series-2",
  "chart-3": "--dn-color-chart-series-3",
  "chart-4": "--dn-color-chart-series-4",
  "chart-5": "--dn-color-chart-series-5",
  positive: "--dn-color-chart-positive",
  negative: "--dn-color-chart-negative",
  neutral: "--dn-color-chart-label",
  red: "--dn-color-red",
  destructive: "--dn-color-destructive",
  yellow: "--dn-color-yellow",
  warning: "--dn-color-warning",
  green: "--dn-color-green",
  success: "--dn-color-success",
  blue: "--dn-color-blue",
  purple: "--dn-color-purple",
};

const categoricalChartColors = [
  "chart-1",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
] as const;

export function getCategoricalChartColor(index: number) {
  return categoricalChartColors[index % categoricalChartColors.length];
}

export function getChartColor(color: ChartColor | undefined) {
  const token = color === undefined ? undefined : chartColorTokens[color];
  return token === undefined ? undefined : `var(${token})`;
}
