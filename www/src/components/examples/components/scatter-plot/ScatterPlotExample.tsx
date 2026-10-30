import { ScatterPlot, View } from "density-ui/react";
import { exoplanetTransitObservations } from "../charts/scientificChartData";

export default function ScatterPlotExample() {
  return (
    <View align="start" gap="md" padding={false} style={{ minHeight: "18rem" }}>
      <ScatterPlot
        aria-label="Exoplanet transit brightness observations"
        color="chart-1"
        data={exoplanetTransitObservations}
        height={288}
        style={{ flex: 1 }}
        title="Exoplanet transit"
        yDomain="data"
      />
    </View>
  );
}
