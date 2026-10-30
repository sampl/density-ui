import { AreaChart, View } from "density-ui/react";
import { asterLabsPriceSeries } from "../charts/asterLabsPriceSeries";

export default function AreaChartSparkExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <AreaChart
        aria-label="Aster Labs intraday price trend"
        color="chart-2"
        data={asterLabsPriceSeries}
        spark
        style={{ width: "160px" }}
      />
    </View>
  );
}
