import { ScatterPlot } from "density-ui/react";
import { releaseRisk as data } from "../charts/chartExampleData";
export default function ScatterPlotColorExample() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        width: "100%",
      }}
    >
      <ScatterPlot aria-label="Chart 1" color="chart-1" data={data} spark />
      <ScatterPlot aria-label="Chart 2" color="chart-2" data={data} spark />
      <ScatterPlot aria-label="Chart 3" color="chart-3" data={data} spark />
      <ScatterPlot aria-label="Chart 4" color="chart-4" data={data} spark />
      <ScatterPlot aria-label="Chart 5" color="chart-5" data={data} spark />
      <ScatterPlot aria-label="Chart 6" color="chart-6" data={data} spark />
      <ScatterPlot aria-label="Positive" color="positive" data={data} spark />
      <ScatterPlot aria-label="Negative" color="negative" data={data} spark />
      <ScatterPlot aria-label="Neutral" color="neutral" data={data} spark />
    </div>
  );
}
