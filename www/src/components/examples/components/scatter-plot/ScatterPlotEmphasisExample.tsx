import { ScatterPlot } from "density-ui/react";
import { releaseRisk as data } from "../charts/chartExampleData";
export default function ScatterPlotEmphasisExample() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        width: "100%",
      }}
    >
      <ScatterPlot
        aria-label="Primary"
        emphasis="primary"
        data={data}
        title="Primary"
        yDomain="data"
      />
      <ScatterPlot
        aria-label="Secondary"
        emphasis="secondary"
        data={data}
        title="Secondary"
        yDomain="data"
      />
      <ScatterPlot
        aria-label="Outline"
        emphasis="outline"
        data={data}
        title="Outline"
        yDomain="data"
      />
      <ScatterPlot
        aria-label="Ghost"
        emphasis="ghost-primary"
        data={data}
        title="Ghost"
        yDomain="data"
      />
    </div>
  );
}
