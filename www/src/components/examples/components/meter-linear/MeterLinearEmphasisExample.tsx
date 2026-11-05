import { MeterLinear, View } from "density-ui/react";

export default function MeterLinearEmphasisExample() {
  return (
    <View gap="xl" style={{ width: "100%" }}>
      <MeterLinear label="Primary" emphasis="primary" value={64} />
      <MeterLinear label="Secondary" emphasis="secondary" value={64} />
      <MeterLinear label="Outline" emphasis="outline" value={64} />
      <MeterLinear label="Ghost primary" emphasis="ghost-primary" value={64} />
      <MeterLinear
        label="Ghost secondary"
        emphasis="ghost-secondary"
        value={64}
      />
      <MeterLinear
        label="Ghost tertiary"
        emphasis="ghost-tertiary"
        value={64}
      />
    </View>
  );
}
