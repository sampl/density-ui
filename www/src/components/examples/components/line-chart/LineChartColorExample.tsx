import { LineChart, View } from "density-ui/react";
import { chartColorExamples } from "../charts/chartExampleData";
import { asterLabsPriceSeries as data } from "../charts/asterLabsPriceSeries";
export default function LineChartColorExample() {
  return (
    <View
      gap="xl"
      layout="grid"
      padding={false}
      style={{
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        width: "100%",
      }}
    >
      {chartColorExamples.map(({ color, label }) => (
        <LineChart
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
