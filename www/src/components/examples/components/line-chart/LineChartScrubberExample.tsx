import { LineChart, View } from "density-ui/react";
import { asterLabsPriceSeries } from "../charts/asterLabsPriceSeries";

export default function LineChartScrubberExample() {
  return (
    <View padding="md" gap="md">
      <LineChart
        aria-label="Full price chart without a scrubber"
        data={asterLabsPriceSeries}
        scrubber={false}
        yDomain="data"
      />
      <LineChart
        aria-label="Price sparkline with a scrubber"
        data={asterLabsPriceSeries}
        scrubber
        spark
        style={{ width: "160px" }}
      />
    </View>
  );
}
