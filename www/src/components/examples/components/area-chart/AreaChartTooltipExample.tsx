import { AreaChart } from "density-ui/react";
import { asterLabsPriceSeries } from "../charts/asterLabsPriceSeries";

export default function AreaChartTooltipExample() {
  return (
    <AreaChart
      aria-label="Aster Labs intraday price without tooltips"
      data={asterLabsPriceSeries}
      tooltip={false}
      yDomain="data"
    />
  );
}
