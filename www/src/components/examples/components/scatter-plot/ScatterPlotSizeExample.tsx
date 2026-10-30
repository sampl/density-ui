import { ScatterPlot } from "density-ui/react";
import { releaseRisk as data } from "../charts/chartExampleData";
export default function ScatterPlotSizeExample() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        width: "100%",
      }}
    >
      <ScatterPlot
        aria-label="2xs"
        size="2xs"
        data={data}
        title="2xs"
        yDomain="data"
      />
      <ScatterPlot
        aria-label="xs"
        size="xs"
        data={data}
        title="xs"
        yDomain="data"
      />
      <ScatterPlot
        aria-label="sm"
        size="sm"
        data={data}
        title="sm"
        yDomain="data"
      />
      <ScatterPlot
        aria-label="md"
        size="md"
        data={data}
        title="md"
        yDomain="data"
      />
      <ScatterPlot
        aria-label="lg"
        size="lg"
        data={data}
        title="lg"
        yDomain="data"
      />
      <ScatterPlot
        aria-label="xl"
        size="xl"
        data={data}
        title="xl"
        yDomain="data"
      />
      <ScatterPlot
        aria-label="2xl"
        size="2xl"
        data={data}
        title="2xl"
        yDomain="data"
      />
      <ScatterPlot
        aria-label="3xl"
        size="3xl"
        data={data}
        title="3xl"
        yDomain="data"
      />
    </div>
  );
}
