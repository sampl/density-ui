import { LineChart, View } from "density-ui/react";
import { asterLabsPriceSeries as data } from "../charts/asterLabsPriceSeries";
export default function LineChartEmphasisExample() {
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
        aria-label="Primary"
        data={data}
        emphasis="primary"
        height={120}
        title="Primary"
        yDomain="data"
      />
      <LineChart
        aria-label="Secondary"
        data={data}
        emphasis="secondary"
        height={120}
        title="Secondary"
        yDomain="data"
      />
      <LineChart
        aria-label="Tertiary"
        data={data}
        emphasis="tertiary"
        height={120}
        title="Tertiary"
        yDomain="data"
      />
    </View>
  );
}
