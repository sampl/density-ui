import { BarChart, View } from "density-ui/react";
import { requestsByPriority as data } from "../charts/chartExampleData";

export default function BarChartSizeExample() {
  return (
    <View
      gap="xl"
      layout="grid"
      padding={false}
      style={{
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        width: "100%",
      }}
    >
      <BarChart
        aria-label="2xs"
        data={data}
        height={100}
        size="2xs"
        title="2xs"
      />
      <BarChart aria-label="xs" data={data} height={100} size="xs" title="xs" />
      <BarChart aria-label="sm" data={data} height={100} size="sm" title="sm" />
      <BarChart aria-label="md" data={data} height={100} size="md" title="md" />
      <BarChart aria-label="lg" data={data} height={100} size="lg" title="lg" />
      <BarChart aria-label="xl" data={data} height={100} size="xl" title="xl" />
      <BarChart
        aria-label="2xl"
        data={data}
        height={100}
        size="2xl"
        title="2xl"
      />
      <BarChart
        aria-label="3xl"
        data={data}
        height={100}
        size="3xl"
        title="3xl"
      />
    </View>
  );
}
