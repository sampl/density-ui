import { MeterRadial, View } from "density-ui/react";

export default function MeterRadialArcExample() {
  return (
    <View padding="md" orientation="horizontal" wrap gap="xl">
      <MeterRadial aria-label="Full ring" value={64} sweepAngle={360} />
      <MeterRadial aria-label="Partial arc" value={64} sweepAngle={240} />
      <MeterRadial aria-label="Semicircle" value={64} sweepAngle={180} />
    </View>
  );
}
