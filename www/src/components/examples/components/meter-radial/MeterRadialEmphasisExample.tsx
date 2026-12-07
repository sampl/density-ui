import { MeterRadial, View } from "density-ui/react";

export default function MeterRadialEmphasisExample() {
  return (
    <View padding="md" gap="xl" orientation="horizontal" wrap>
      <MeterRadial
        style={{ width: 120 }}
        label="Primary"
        emphasis="primary"
        value={64}
      />
      <MeterRadial
        style={{ width: 120 }}
        label="Secondary"
        emphasis="secondary"
        value={64}
      />
      <MeterRadial
        style={{ width: 120 }}
        label="Tertiary"
        emphasis="tertiary"
        value={64}
      />
    </View>
  );
}
