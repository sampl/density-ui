import { LineChart } from "density-ui/react";
import { asterLabsPriceSeries } from "../charts/asterLabsPriceSeries";

export default function LineChartPaddingExample() {
  return (
    <LineChart
      aria-label="Aster Labs price with padding"
      data={asterLabsPriceSeries}
      padding
      title="Aster Labs price"
      yDomain="data"
    />
  );
}
