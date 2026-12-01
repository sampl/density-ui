import { BarChart } from "density-ui/react";
import { requestsByPriority } from "../charts/chartExampleData";

export default function BarChartPaddingExample() {
  return (
    <>
      <BarChart
        subtitle="None padding"
        aria-label="Requests by priority with none padding"
        data={requestsByPriority}
        padding="none"
      />
      <BarChart
        subtitle="Small padding"
        aria-label="Requests by priority with small padding"
        data={requestsByPriority}
        padding="sm"
      />
      <BarChart
        subtitle="Medium padding"
        aria-label="Requests by priority with medium padding"
        data={requestsByPriority}
        padding="md"
      />
      <BarChart
        subtitle="Large padding"
        aria-label="Requests by priority with large padding"
        data={requestsByPriority}
        padding="lg"
      />
    </>
  );
}
