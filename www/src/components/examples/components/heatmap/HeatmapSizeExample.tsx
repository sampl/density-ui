import { Heatmap, View } from "density-ui/react";
import { activityCells } from "./HeatmapExample";

export default function HeatmapSizeExample() {
  return (
    <View gap="md" padding={false}>
      <Heatmap
        aria-label="Study activity with small squares"
        data={activityCells}
        height={120}
        size="sm"
      />
      <Heatmap
        aria-label="Study activity with large squares"
        data={activityCells}
        height={120}
        size="2xl"
      />
    </View>
  );
}
