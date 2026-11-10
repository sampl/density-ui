import type * as React from "react";
import type {
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "../../../core/index";

export type ChartColor =
  | "chart-1"
  | "chart-2"
  | "chart-3"
  | "chart-4"
  | "chart-5"
  | "chart-6"
  | "positive"
  | "negative"
  | "neutral";

/*
 * Charts keep their existing semantic emphasis options. The reduced ghost
 * variants are interactive-control treatments, not data-visualization colors.
 */
export type ChartEmphasis = Exclude<
  DensityEmphasis,
  "ghost-secondary" | "ghost-tertiary"
>;
export type ChartSize = DensitySize;
export type CartesianChartYDomain = "zero" | "data";

export type CartesianChartDatum = {
  label?: string;
  x: Date | number | string;
  y: number;
};

export type ValueChartDatum = {
  label: string;
  value: number;
};

export type ChartAnimationProps = {
  /** Whether the chart marks animate into view. */
  animate?: boolean;
};

export type ChartProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "color" | "title"
> & {
  /** A concise accessible summary of the chart's purpose. */
  "aria-label": string;
  color?: ChartColor;
  /** Controls the Density label size used by visible chart annotations. */
  size?: ChartSize;
  /** Controls the Density label color used by visible chart annotations. */
  emphasis?: ChartEmphasis;
  height?: number;
  /** Outer spacing around the frame; does not affect plotted mark geometry. */
  padding?: DensityPadding;
  spark?: boolean;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
};

export type CartesianChartProps = ChartProps & {
  data: CartesianChartDatum[];
  /** Whether the y-axis includes zero or zooms to the padded data range. */
  yDomain?: CartesianChartYDomain;
};
export type TrendChartProps = CartesianChartProps &
  ChartAnimationProps & { scrubber?: boolean; tooltip?: boolean };
export type ValueChartProps = ChartProps & { data: ValueChartDatum[] };
