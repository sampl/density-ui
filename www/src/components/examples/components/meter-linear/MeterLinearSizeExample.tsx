import { MeterLinear, View } from "density-ui/react";

export default function MeterLinearSizeExample() {
  return (
    <View padding="md" gap="xl" style={{ width: "100%" }}>
      <MeterLinear label="2xs" size="2xs" value={64} />
      <MeterLinear label="xs" size="xs" value={64} />
      <MeterLinear label="sm" size="sm" value={64} />
      <MeterLinear label="md" size="md" value={64} />
      <MeterLinear label="lg" size="lg" value={64} />
      <MeterLinear label="xl" size="xl" value={64} />
      <MeterLinear label="2xl" size="2xl" value={64} />
      <MeterLinear label="3xl" size="3xl" value={64} />
    </View>
  );
}
