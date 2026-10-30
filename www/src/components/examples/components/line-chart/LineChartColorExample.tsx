import { LineChart, View } from "density-ui/react";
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
      <LineChart
        aria-label="Chart 1"
        color="chart-1"
        data={data}
        height={100}
        title="Chart 1"
        yDomain="data"
      />
      <LineChart
        aria-label="Chart 2"
        color="chart-2"
        data={data}
        height={100}
        title="Chart 2"
        yDomain="data"
      />
      <LineChart
        aria-label="Chart 3"
        color="chart-3"
        data={data}
        height={100}
        title="Chart 3"
        yDomain="data"
      />
      <LineChart
        aria-label="Chart 4"
        color="chart-4"
        data={data}
        height={100}
        title="Chart 4"
        yDomain="data"
      />
      <LineChart
        aria-label="Chart 5"
        color="chart-5"
        data={data}
        height={100}
        title="Chart 5"
        yDomain="data"
      />
      <LineChart
        aria-label="Chart 6"
        color="chart-6"
        data={data}
        height={100}
        title="Chart 6"
        yDomain="data"
      />
      <LineChart
        aria-label="Positive"
        color="positive"
        data={data}
        height={100}
        title="Positive"
        yDomain="data"
      />
      <LineChart
        aria-label="Negative"
        color="negative"
        data={data}
        height={100}
        title="Negative"
        yDomain="data"
      />
      <LineChart
        aria-label="Neutral"
        color="neutral"
        data={data}
        height={100}
        title="Neutral"
        yDomain="data"
      />
    </View>
  );
}
