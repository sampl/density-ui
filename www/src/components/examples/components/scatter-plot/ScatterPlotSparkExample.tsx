import { ScatterPlot, View } from "density-ui/react";
import { releaseRisk } from "../charts/chartExampleData";

export default function ScatterPlotSparkExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ScatterPlot
        aria-label="Release risk by area"
        color="chart-1"
        data={releaseRisk}
        spark
        style={{ width: "160px" }}
      />
    </View>
  );
}
