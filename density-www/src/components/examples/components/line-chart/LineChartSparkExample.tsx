import { LineChart, View } from "density-base-ui";
import { asterLabsPriceSeries } from "../charts/asterLabsPriceSeries";

export default function LineChartSparkExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <LineChart
        aria-label="Aster Labs intraday price trend"
        color="positive"
        data={asterLabsPriceSeries}
        spark
        style={{ width: "160px" }}
      />
    </View>
  );
}
