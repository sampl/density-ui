import { AreaChart, View } from "density-ui/react";
import { asterLabsPriceSeries as data } from "../charts/asterLabsPriceSeries";

export default function AreaChartEmphasisExample() {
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
      <AreaChart
        aria-label="Primary"
        data={data}
        emphasis="primary"
        height={120}
        title="Primary"
        yDomain="data"
      />
      <AreaChart
        aria-label="Secondary"
        data={data}
        emphasis="secondary"
        height={120}
        title="Secondary"
        yDomain="data"
      />
      <AreaChart
        aria-label="Outline"
        data={data}
        emphasis="outline"
        height={120}
        title="Outline"
        yDomain="data"
      />
      <AreaChart
        aria-label="Ghost"
        data={data}
        emphasis="ghost-primary"
        height={120}
        title="Ghost"
        yDomain="data"
      />
    </View>
  );
}
