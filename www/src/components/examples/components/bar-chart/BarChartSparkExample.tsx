import { BarChart, View } from "density-ui/react";
import { requestsByPriority } from "../charts/chartExampleData";

export default function BarChartSparkExample() {
  return (
    <View align="start" gap="md" padding="none">
      <BarChart
        aria-label="Requests by priority"
        color="chart-3"
        data={requestsByPriority}
        spark
        style={{ width: "160px" }}
      />
    </View>
  );
}
