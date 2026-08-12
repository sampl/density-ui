import { extent, scaleBand, scaleLinear, scaleTime } from "d3";
import type { CartesianChartDatum, CartesianChartYDomain } from "./chartTypes";

export type CartesianScale =
  | ReturnType<typeof scaleBand<string>>
  | ReturnType<typeof scaleLinear>
  | ReturnType<typeof scaleTime>;

export function getCartesianXScale(
  data: CartesianChartDatum[],
  width: number,
): CartesianScale | null {
  const values = data.map((datum) => datum.x);
  const allNumbers = values.every(
    (value) => typeof value === "number" && Number.isFinite(value),
  );
  const allDates = values.every(
    (value) => value instanceof Date && !Number.isNaN(value.getTime()),
  );
  const allStrings = values.every(
    (value) => typeof value === "string" && value.length > 0,
  );

  if (allNumbers) {
    const [minimum = 0, maximum = 1] = extent(values as number[]);
    return scaleLinear()
      .domain(paddedDomain(minimum, maximum))
      .range([0, width]);
  }
  if (allDates) {
    const [minimum, maximum] = extent(values as Date[]);
    if (minimum == null || maximum == null) return null;
    return scaleTime()
      .domain(
        minimum.getTime() === maximum.getTime()
          ? [new Date(minimum.getTime() - 1), new Date(maximum.getTime() + 1)]
          : [minimum, maximum],
      )
      .range([0, width]);
  }
  if (allStrings)
    return scaleBand<string>()
      .domain(values as string[])
      .range([0, width])
      .padding(0.2);
  return null;
}

export function getYScale(
  values: number[],
  height: number,
  yDomain: CartesianChartYDomain = "zero",
) {
  if (!values.every(Number.isFinite)) return null;
  const [minimum = 0, maximum = 1] = extent(values);
  const domain =
    yDomain === "data"
      ? paddedDataDomain(minimum, maximum)
      : paddedDomain(Math.min(0, minimum), maximum);
  return scaleLinear()
    .domain(domain)
    .range([height, 0]);
}

function paddedDomain(minimum: number, maximum: number): [number, number] {
  if (minimum === maximum) return [minimum - 1, maximum + 1];
  return [minimum, maximum];
}

function paddedDataDomain(minimum: number, maximum: number): [number, number] {
  if (minimum === maximum) {
    const padding = minimum === 0 ? 1 : Math.abs(minimum) * 0.05;
    return [minimum - padding, maximum + padding];
  }
  const padding = (maximum - minimum) * 0.05;
  return [minimum - padding, maximum + padding];
}
