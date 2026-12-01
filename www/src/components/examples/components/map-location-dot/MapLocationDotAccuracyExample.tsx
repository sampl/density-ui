import { MapLocationDot, View } from "density-ui/react";

export default function MapLocationDotAccuracyExample() {
  return (
    <View align="center" orientation="horizontal" padding="none" wrap>
      <View
        padding="md"
        align="center"
        justify="center"
        style={{ width: 96, minHeight: 96 }}
      >
        <MapLocationDot accuracyRadius={16} />
      </View>
      <View
        padding="md"
        align="center"
        justify="center"
        style={{ width: 96, minHeight: 96 }}
      >
        <MapLocationDot accuracyRadius={32} />
      </View>
    </View>
  );
}
