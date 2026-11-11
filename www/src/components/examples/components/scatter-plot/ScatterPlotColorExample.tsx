import { ScatterPlot } from "density-ui/react";
import {
  chartColorExamples,
  releaseRisk as data,
} from "../charts/chartExampleData";
export default function ScatterPlotColorExample() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        width: "100%",
      }}
    >
      {chartColorExamples.map(({ color, label }) => (
        <ScatterPlot
          aria-label={label}
          color={color}
          key={color}
          data={data}
          spark
        />
      ))}
    </div>
  );
}
