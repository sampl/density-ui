import { LineChart } from "density-ui/react";
import { asterLabsPriceSeries } from "../charts/asterLabsPriceSeries";

export default function LineChartTooltipExample() {
  return (
    <LineChart
      aria-label="Aster Labs intraday price without tooltips"
      data={asterLabsPriceSeries}
      tooltip={false}
      yDomain="data"
    />
  );
}
