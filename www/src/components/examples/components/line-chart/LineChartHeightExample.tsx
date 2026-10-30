import { LineChart, View } from "density-ui/react";
import { asterLabsPriceSeries as data } from "../charts/asterLabsPriceSeries";
export default function LineChartHeightExample() {
  return (
    <View
      gap="xl"
      layout="grid"
      padding={false}
      style={{
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        width: "100%",
      }}
    >
      <LineChart
        aria-label="120 pixel chart"
        data={data}
        height={120}
        title="120 pixels"
        yDomain="data"
      />
      <LineChart
        aria-label="240 pixel chart"
        data={data}
        height={240}
        title="240 pixels"
        yDomain="data"
      />
    </View>
  );
}
