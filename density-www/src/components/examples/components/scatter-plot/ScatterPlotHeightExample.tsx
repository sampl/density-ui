import { ScatterPlot } from "density-base-ui";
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
