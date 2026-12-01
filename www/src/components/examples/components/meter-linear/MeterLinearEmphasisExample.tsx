import { MeterLinear, View } from "density-ui/react";

export default function MeterLinearEmphasisExample() {
  return (
    <View padding="md" gap="xl" style={{ width: "100%" }}>
      <MeterLinear label="Primary" emphasis="primary" value={64} />
      <MeterLinear label="Secondary" emphasis="secondary" value={64} />
      <MeterLinear label="Tertiary" emphasis="tertiary" value={64} />
    </View>
  );
}
