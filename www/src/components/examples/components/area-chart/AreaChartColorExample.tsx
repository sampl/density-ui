import { AreaChart, View } from "density-ui/react";
import { chartColorExamples } from "../charts/chartExampleData";
import { asterLabsPriceSeries as data } from "../charts/asterLabsPriceSeries";

export default function AreaChartColorExample() {
  return (
    <View
      gap="3xl"
      layout="grid"
      padding={false}
      style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
    >
      {chartColorExamples.map(({ color, label }) => (
        <AreaChart
          aria-label={label}
          color={color}
          key={color}
          data={data}
          height={100}
          title={label}
          yDomain="data"
        />
      ))}
    </View>
  );
}
