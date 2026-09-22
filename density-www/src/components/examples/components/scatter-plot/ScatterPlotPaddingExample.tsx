import { ScatterPlot } from "density-base-ui";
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
