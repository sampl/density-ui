import { AreaChart, Heatmap, View } from "density-ui/react";

import { asterLabsPriceSeries } from "./charts/asterLabsPriceSeries";
import { activityCells } from "./heatmap/HeatmapExample";

export default function DataVisualizationExample() {
  return (
    <View align="stretch" gap="lg" padding={false}>
      <AreaChart
        aria-label="Complex data series"
        color="chart-2"
        data={asterLabsPriceSeries}
        height={200}
        size="xs"
        yDomain="data"
      />
      <Heatmap
        aria-label="Study activity over fourteen weeks"
        color="chart-2"
        data={activityCells}
        size="sm"
      />
    </View>
  );
}
