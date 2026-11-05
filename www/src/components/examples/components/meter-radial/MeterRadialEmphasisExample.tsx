import { MeterRadial, View } from "density-ui/react";

export default function MeterRadialEmphasisExample() {
  return (
    <View gap="xl" orientation="horizontal" wrap>
      <MeterRadial label="Primary" emphasis="primary" value={64} />
      <MeterRadial label="Secondary" emphasis="secondary" value={64} />
      <MeterRadial label="Outline" emphasis="outline" value={64} />
      <MeterRadial label="Ghost primary" emphasis="ghost-primary" value={64} />
      <MeterRadial
        label="Ghost secondary"
        emphasis="ghost-secondary"
        value={64}
      />
      <MeterRadial
        label="Ghost tertiary"
        emphasis="ghost-tertiary"
        value={64}
      />
    </View>
  );
}
