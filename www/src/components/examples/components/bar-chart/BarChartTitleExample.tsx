import { BarChart } from "density-ui/react";
import { requestsByPriority as data } from "../charts/chartExampleData";

export default function BarChartTitleExample() {
  return (
    <BarChart
      aria-label="Weekly visitors"
      data={data}
      title="Weekly visitors"
      subtitle="Compared with the previous seven days"
    />
  );
}
