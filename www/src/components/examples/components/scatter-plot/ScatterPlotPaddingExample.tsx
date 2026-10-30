import { ScatterPlot } from "density-ui/react";
import { releaseRisk } from "../charts/chartExampleData";

export default function ScatterPlotPaddingExample() {
  return (
    <ScatterPlot
      aria-label="Release risk by team with padding"
      data={releaseRisk}
      padding
      yDomain="data"
    />
  );
}
