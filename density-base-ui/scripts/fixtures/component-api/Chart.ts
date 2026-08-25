export type ChartProps = {
  data: Array<{ x: number; y: number }>;
  color?: string;
};

export function Chart({ color = "blue", data }: ChartProps) {
  return { color, data };
}
