import { AreaChart, View } from "density-ui/react";
import { asterLabsPriceSeries } from "../charts/asterLabsPriceSeries";

export default function AreaChartScrubberExample() {
  return (
    <View padding="md" gap="md">
      <AreaChart
        aria-label="Full price chart without a scrubber"
        data={asterLabsPriceSeries}
        scrubber={false}
        yDomain="data"
      />
      <AreaChart
        aria-label="Price sparkline with a scrubber"
        data={asterLabsPriceSeries}
        scrubber
        spark
        style={{ width: "160px" }}
      />
    </View>
  );
}
