import { PieChart } from "density-ui/react";

const trafficSources = [
  { label: "Organic", value: 42 },
  { label: "Referral", value: 27 },
  { label: "Direct", value: 18 },
  { label: "Paid", value: 13 },
];

export default function PieChartPaddingExample() {
  return (
    <>
      <PieChart
        subtitle="None padding"
        aria-label="Traffic sources with none padding"
        data={trafficSources}
        padding="none"
      />
      <PieChart
        subtitle="Small padding"
        aria-label="Traffic sources with small padding"
        data={trafficSources}
        padding="sm"
      />
      <PieChart
        subtitle="Medium padding"
        aria-label="Traffic sources with medium padding"
        data={trafficSources}
        padding="md"
      />
      <PieChart
        subtitle="Large padding"
        aria-label="Traffic sources with large padding"
        data={trafficSources}
        padding="lg"
      />
    </>
  );
}
