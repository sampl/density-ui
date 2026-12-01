import { LineChart } from "density-ui/react";
import { asterLabsPriceSeries } from "../charts/asterLabsPriceSeries";

export default function LineChartPaddingExample() {
  return (
    <>
      <LineChart
        subtitle="None padding"
        aria-label="Aster Labs price with none padding"
        data={asterLabsPriceSeries}
        padding="none"
        title="Aster Labs price"
        yDomain="data"
      />
      <LineChart
        subtitle="Small padding"
        aria-label="Aster Labs price with small padding"
        data={asterLabsPriceSeries}
        padding="sm"
        title="Aster Labs price"
        yDomain="data"
      />
      <LineChart
        subtitle="Medium padding"
        aria-label="Aster Labs price with medium padding"
        data={asterLabsPriceSeries}
        padding="md"
        title="Aster Labs price"
        yDomain="data"
      />
      <LineChart
        subtitle="Large padding"
        aria-label="Aster Labs price with large padding"
        data={asterLabsPriceSeries}
        padding="lg"
        title="Aster Labs price"
        yDomain="data"
      />
    </>
  );
}
