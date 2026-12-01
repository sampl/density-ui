import { MeterRadial, View } from "density-ui/react";

export default function MeterRadialValueExample() {
  return (
    <View padding="md" orientation="horizontal" wrap gap="xl">
      <MeterRadial label="Value hidden" value={64} />
      <MeterRadial label="Value shown" value={64} showValue />
      <MeterRadial
        label="Custom text"
        value={64}
        showValue
        valueText="64 GB used"
      />
    </View>
  );
}
