import { ScatterPlot } from "density-ui/react";
import { releaseRisk } from "../charts/chartExampleData";

export default function ScatterPlotPaddingExample() {
  return (
    <>
      <ScatterPlot
        subtitle="None padding"
        aria-label="Release risk by team with none padding"
        data={releaseRisk}
        padding="none"
        yDomain="data"
      />
      <ScatterPlot
        subtitle="Small padding"
        aria-label="Release risk by team with small padding"
        data={releaseRisk}
        padding="sm"
        yDomain="data"
      />
      <ScatterPlot
        subtitle="Medium padding"
        aria-label="Release risk by team with medium padding"
        data={releaseRisk}
        padding="md"
        yDomain="data"
      />
      <ScatterPlot
        subtitle="Large padding"
        aria-label="Release risk by team with large padding"
        data={releaseRisk}
        padding="lg"
        yDomain="data"
      />
    </>
  );
}
