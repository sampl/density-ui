import { MeterLinear, View } from "density-ui/react";

export default function MeterLinearValueExample() {
  return (
    <View padding="md" gap="xl" style={{ width: "100%" }}>
      <MeterLinear aria-label="Value hidden" value={64} />
      <MeterLinear aria-label="Value shown" value={64} showValue />
      <MeterLinear
        aria-label="Custom text"
        value={64}
        showValue
        valueText="64 GB used of 100 GB capacity"
      />
    </View>
  );
}
