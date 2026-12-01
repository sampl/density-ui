import { MeterLinear, View } from "density-ui/react";

export default function MeterLinearSegmentsExample() {
  return (
    <View padding="md" gap="xl" style={{ width: "100%" }}>
      <MeterLinear aria-label="Continuous" value={64} />
      <MeterLinear aria-label="Equal blocks" value={64} segments={10} />
    </View>
  );
}
