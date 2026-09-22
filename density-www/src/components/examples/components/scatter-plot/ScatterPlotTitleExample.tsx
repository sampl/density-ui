import { ScatterPlot } from "density-base-ui";
import { releaseRisk } from "../charts/chartExampleData";
export default function ScatterPlotTitleExample() {
  return (
    <ScatterPlot
      aria-label="Latency and throughput"
      data={releaseRisk}
      title="Latency and throughput"
      subtitle="Requests from the previous seven days"
      yDomain="data"
    />
  );
}
