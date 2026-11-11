import { BarChart, View } from "density-ui/react";
import {
  chartColorExamples,
  requestsByPriority as data,
} from "../charts/chartExampleData";

export default function BarChartColorExample() {
  return (
    <View
      gap="xl"
      layout="grid"
      padding={false}
      style={{
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        width: "100%",
      }}
    >
      {chartColorExamples.map(({ color, label }) => (
        <BarChart
          aria-label={label}
          color={color}
          key={color}
          data={data}
          height={100}
          title={label}
        />
      ))}
    </View>
  );
}
