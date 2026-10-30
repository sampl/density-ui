import { PieChart } from "density-ui/react";
const data = [
  { label: "Direct", value: 60 },
  { label: "Search", value: 40 },
];
export default function PieChartTitleExample() {
  return (
    <PieChart
      aria-label="Traffic sources"
      data={data}
      title="Traffic sources"
      subtitle="Visitors from the previous seven days"
    />
  );
}
