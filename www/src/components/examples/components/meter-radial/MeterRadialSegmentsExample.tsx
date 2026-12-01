import { MeterRadial, View } from "density-ui/react";

export default function MeterRadialSegmentsExample() {
  return (
    <View padding="md" orientation="horizontal" wrap gap="xl">
      <MeterRadial aria-label="Continuous" value={64} />
      <MeterRadial aria-label="Equal blocks" value={64} segments={12} />
    </View>
  );
}
