import { MeterRadial, View } from "density-ui/react";

export default function MeterRadialSizeExample() {
  return (
    <View padding="md" gap="xl" orientation="horizontal" wrap>
      <MeterRadial label="2xs" size="2xs" value={64} />
      <MeterRadial label="xs" size="xs" value={64} />
      <MeterRadial label="sm" size="sm" value={64} />
      <MeterRadial label="md" size="md" value={64} />
      <MeterRadial label="lg" size="lg" value={64} />
      <MeterRadial label="xl" size="xl" value={64} />
      <MeterRadial label="2xl" size="2xl" value={64} />
      <MeterRadial label="3xl" size="3xl" value={64} />
    </View>
  );
}
