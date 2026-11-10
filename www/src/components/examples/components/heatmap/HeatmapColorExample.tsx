import { Heatmap, View } from "density-ui/react";
import { activityCells, coloredActivityCells } from "./HeatmapExample";

export default function HeatmapColorExample() {
  return (
    <View gap="md" padding={false}>
      <Heatmap
        aria-label="Study activity in the default color"
        data={activityCells}
        height={120}
        title="Default color"
      />
      <Heatmap
        aria-label="Study activity in a chart-wide color"
        color="chart-3"
        data={activityCells}
        height={120}
        title="Chart-wide color"
      />
      <Heatmap
        aria-label="Study activity with individual cell colors"
        data={coloredActivityCells}
        height={120}
        title="Individual cell colors"
      />
    </View>
  );
}
