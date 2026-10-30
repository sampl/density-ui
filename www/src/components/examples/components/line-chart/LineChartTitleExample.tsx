import { LineChart } from "density-ui/react";
import { ChartLine } from "lucide-react";
import { asterLabsPriceSeries as data } from "../charts/asterLabsPriceSeries";
export default function LineChartTitleExample() {
  return (
    <LineChart
      aria-label="Weekly visitors"
      data={data}
      title="Weekly visitors"
      subtitle="Compared with the previous seven days"
      childrenStart={<ChartLine aria-hidden="true" size={16} />}
      yDomain="data"
    />
  );
}
