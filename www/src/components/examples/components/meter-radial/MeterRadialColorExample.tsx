import { MeterRadial, View } from "density-ui/react";

export default function MeterRadialColorExample() {
  return (
    <View orientation="horizontal" wrap gap="xl">
      <MeterRadial label="Chart 1" color="chart-1" value={64} />
      <MeterRadial label="Chart 2" color="chart-2" value={64} />
      <MeterRadial label="Chart 3" color="chart-3" value={64} />
      <MeterRadial label="Chart 4" color="chart-4" value={64} />
      <MeterRadial label="Chart 5" color="chart-5" value={64} />
      <MeterRadial label="Chart 6" color="chart-6" value={64} />
      <MeterRadial label="Positive" color="positive" value={64} />
      <MeterRadial label="Negative" color="negative" value={64} />
      <MeterRadial label="Neutral" color="neutral" value={64} />
    </View>
  );
}
