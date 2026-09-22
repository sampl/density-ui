import { LineChart } from "density-base-ui";
import { asterLabsPriceSeries } from "../charts/asterLabsPriceSeries";

export default function LineChartExample() {
  return (
    <LineChart
      aria-label="Aster Labs intraday price"
      data={asterLabsPriceSeries}
      yDomain="data"
    />
  );
}
