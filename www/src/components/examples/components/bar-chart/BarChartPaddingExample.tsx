import { BarChart } from "density-ui/react";
import { requestsByPriority } from "../charts/chartExampleData";

export default function BarChartPaddingExample() {
  return (
    <BarChart
      aria-label="Requests by priority with padding"
      data={requestsByPriority}
      padding
    />
  );
}
