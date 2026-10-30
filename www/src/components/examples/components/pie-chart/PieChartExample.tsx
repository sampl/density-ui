import { PieChart } from "density-ui/react";

const trafficSources = [
  { label: "Direct", value: 42 },
  { label: "Search", value: 31 },
  { label: "Referral", value: 17 },
  { label: "Email", value: 10 },
];

export default function PieChartExample() {
  return <PieChart aria-label="Traffic sources" data={trafficSources} />;
}
