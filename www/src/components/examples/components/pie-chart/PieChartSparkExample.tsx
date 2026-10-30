import { PieChart, View } from "density-ui/react";

const incidentSources = [
  { label: "Monitor", value: 46 },
  { label: "User", value: 24 },
  { label: "Deploy", value: 18 },
  { label: "Vendor", value: 12 },
];

export default function PieChartSparkExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <PieChart
        aria-label="Incident source share"
        data={incidentSources}
        spark
        style={{ width: "160px" }}
      />
    </View>
  );
}
