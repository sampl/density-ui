import { MeterRadial, View } from "density-ui/react";

export default function MeterRadialEmphasisExample() {
  return (
    <View padding="md" gap="xl" orientation="horizontal" wrap>
      <MeterRadial label="Primary" emphasis="primary" value={64} />
      <MeterRadial label="Secondary" emphasis="secondary" value={64} />
      <MeterRadial label="Tertiary" emphasis="tertiary" value={64} />
    </View>
  );
}
