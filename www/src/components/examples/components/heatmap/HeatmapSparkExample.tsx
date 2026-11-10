import { Heatmap } from "density-ui/react";
import { sparkActivityCells } from "./HeatmapExample";

export default function HeatmapSparkExample() {
  return (
    <Heatmap
      aria-label="Compact study activity over fourteen weeks"
      data={sparkActivityCells}
      spark
    />
  );
}
