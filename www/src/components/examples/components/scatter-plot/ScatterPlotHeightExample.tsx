import { ScatterPlot } from "density-ui/react";
import { releaseRisk } from "../charts/chartExampleData";
export default function ScatterPlotHeightExample() {
  return (
    <ScatterPlot
      aria-label="Compact chart"
      data={releaseRisk}
      height={120}
      yDomain="data"
    />
  );
}
