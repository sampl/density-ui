import { PieChart } from "density-ui/react";

const trafficSources = [
  { label: "Organic", value: 42 },
  { label: "Referral", value: 27 },
  { label: "Direct", value: 18 },
  { label: "Paid", value: 13 },
];

export default function PieChartPaddingExample() {
  return (
    <PieChart
      aria-label="Traffic sources with padding"
      data={trafficSources}
      padding
    />
  );
}
