import { MapLocationDot, View } from "density-ui/react";

export default function MapLocationDotPulsingExample() {
  return (
    <View align="center" gap="lg" orientation="horizontal" padding={false} wrap>
      <MapLocationDot pulsing={false} />
      <MapLocationDot pulsing />
    </View>
  );
}
