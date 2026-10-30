import { PieChart, View } from "density-ui/react";
const data = [
  { label: "Direct", value: 60 },
  { label: "Search", value: 40 },
];
export default function PieChartSizeExample() {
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
      <PieChart
        aria-label="2xs"
        data={data}
        height={100}
        size="2xs"
        title="2xs"
      />
      <PieChart aria-label="xs" data={data} height={100} size="xs" title="xs" />
      <PieChart aria-label="sm" data={data} height={100} size="sm" title="sm" />
      <PieChart aria-label="md" data={data} height={100} size="md" title="md" />
      <PieChart aria-label="lg" data={data} height={100} size="lg" title="lg" />
      <PieChart aria-label="xl" data={data} height={100} size="xl" title="xl" />
      <PieChart
        aria-label="2xl"
        data={data}
        height={100}
        size="2xl"
        title="2xl"
      />
      <PieChart
        aria-label="3xl"
        data={data}
        height={100}
        size="3xl"
        title="3xl"
      />
    </View>
  );
}
