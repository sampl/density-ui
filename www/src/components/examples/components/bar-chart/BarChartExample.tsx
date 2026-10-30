import { BarChart, View } from "density-ui/react";

const requestsByRoute = [
  { label: "Search", value: 84 },
  { label: "Projects", value: 63 },
  { label: "Settings", value: 41 },
  { label: "Billing", value: 28 },
];

export default function BarChartExample() {
  return (
    <View align="start" gap="md" padding={false} style={{ minHeight: "18rem" }}>
      <BarChart
        aria-label="Requests by route"
        color="chart-3"
        data={requestsByRoute}
        height={288}
        style={{ flex: 1 }}
        title="Requests by route"
      />
    </View>
  );
}
