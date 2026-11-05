import { MeterLinear, View } from "density-ui/react";

export default function MeterLinearColorExample() {
  return (
    <View gap="xl" style={{ width: "100%" }}>
      <MeterLinear label="Chart 1" color="chart-1" value={64} />
      <MeterLinear label="Chart 2" color="chart-2" value={64} />
      <MeterLinear label="Chart 3" color="chart-3" value={64} />
      <MeterLinear label="Chart 4" color="chart-4" value={64} />
      <MeterLinear label="Chart 5" color="chart-5" value={64} />
      <MeterLinear label="Chart 6" color="chart-6" value={64} />
      <MeterLinear label="Positive" color="positive" value={64} />
      <MeterLinear label="Negative" color="negative" value={64} />
      <MeterLinear label="Neutral" color="neutral" value={64} />
    </View>
  );
}
