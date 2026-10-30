import { AreaChart } from "density-ui/react";
import { asterLabsPriceSeries as data } from "../charts/asterLabsPriceSeries";

export default function AreaChartTitleExample() {
  return (
    <AreaChart
      aria-label="Weekly visitors"
      data={data}
      title="Weekly visitors"
      subtitle="Compared with the previous seven days"
      yDomain="data"
    />
  );
}
