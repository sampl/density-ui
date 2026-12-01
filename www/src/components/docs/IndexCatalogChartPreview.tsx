import {
  AreaChart,
  BarChart,
  Histogram,
  LineChart,
  ScatterPlot,
} from "density-ui/react";
import { asterLabsPriceSeries } from "../examples/components/charts/asterLabsPriceSeries";

const requestCounts = [
  12, 16, 14, 18, 20, 17, 22, 26, 23, 31, 28, 34, 39, 36, 42, 47, 44, 54, 58,
  51, 49, 42, 40, 35, 36, 31, 28, 33, 29, 27, 25, 28, 30, 36, 39, 43, 39, 50,
  47, 55, 59, 64, 57, 56, 53, 48, 51, 45, 41, 43, 38, 36, 33, 29, 33, 26, 27,
  23, 20, 18,
].map((value, index) => ({ label: `Minute ${index + 1}`, value }));

const releaseRisk = [
  8, 18, 11, 22, 15, 25, 29, 16, 20, 33, 24, 31, 15, 28, 24, 37, 31, 26, 34, 21,
  34, 42, 29, 25, 41, 32, 38, 46, 28, 34, 42, 32, 54, 38, 47, 55, 35, 43, 32,
  49, 56, 47, 58, 43, 53, 47, 60, 42, 55, 49, 63, 53, 48, 59, 66, 55, 71, 50,
  66, 61,
].map((y, index) => ({ x: index + 1, y, label: `Deployment ${index + 1}` }));

const buildDurations = [
  1, 2, 4, 6, 9, 14, 20, 24, 28, 30, 27, 23, 18, 14, 10, 6, 3, 1,
].flatMap((count, index) =>
  Array.from({ length: count }, () => 18 + index * 2),
);

const sparkProps = { spark: true, padding: "none" } as const;

const chartPreviews = {
  "area-chart": (
    <AreaChart
      {...sparkProps}
      aria-label="Aster Labs intraday price trend"
      color="chart-2"
      data={asterLabsPriceSeries}
      scrubber
    />
  ),
  "bar-chart": (
    <BarChart
      {...sparkProps}
      aria-label="Requests per minute"
      color="chart-3"
      data={requestCounts}
    />
  ),
  histogram: (
    <Histogram
      {...sparkProps}
      aria-label="Build duration distribution"
      color="neutral"
      data={buildDurations}
    />
  ),
  "line-chart": (
    <LineChart
      {...sparkProps}
      aria-label="Aster Labs intraday price trend"
      color="positive"
      data={asterLabsPriceSeries}
      scrubber
    />
  ),
  "scatter-plot": (
    <ScatterPlot
      {...sparkProps}
      aria-label="Release risk by deployment"
      color="chart-1"
      data={releaseRisk}
    />
  ),
};

type IndexCatalogChart = keyof typeof chartPreviews;

export function hasIndexCatalogChart(id: string): id is IndexCatalogChart {
  return Object.hasOwn(chartPreviews, id);
}

export function IndexCatalogChartPreview({
  chart,
}: {
  chart: IndexCatalogChart;
}) {
  return (
    <div style={{ width: "min(10rem, 100%)" }}>{chartPreviews[chart]}</div>
  );
}
