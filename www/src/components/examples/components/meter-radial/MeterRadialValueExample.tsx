import { MeterRadial, View } from "density-ui/react";

export default function MeterRadialValueExample() {
  return (
    <View padding="md" orientation="horizontal" wrap gap="xl">
      <MeterRadial style={{ width: 120 }} label="Value hidden" value={64} />
      <MeterRadial
        style={{ width: 120 }}
        label="Value shown"
        value={64}
        showValue
      />
      <MeterRadial
        style={{ width: 120 }}
        label="Custom text"
        value={64}
        showValue
        valueText="64 GB used"
      />
    </View>
  );
}
