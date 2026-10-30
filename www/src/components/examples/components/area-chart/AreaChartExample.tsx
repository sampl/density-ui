import { AreaChart, View } from "density-ui/react";
import { asterLabsPriceSeries } from "../charts/asterLabsPriceSeries";

export default function AreaChartExample() {
  return (
    <View align="start" gap="md" padding={false} style={{ minHeight: "18rem" }}>
      <AreaChart
        aria-label="Aster Labs intraday price"
        color="chart-2"
        data={asterLabsPriceSeries}
        height={288}
        style={{ flex: 1 }}
        title="Aster Labs price"
        yDomain="data"
      />
    </View>
  );
}
