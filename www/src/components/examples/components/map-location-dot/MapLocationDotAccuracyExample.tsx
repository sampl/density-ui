import { MapLocationDot, View } from "density-ui/react";

export default function MapLocationDotAccuracyExample() {
  return (
    <View align="center" orientation="horizontal" padding={false} wrap>
      <View
        align="center"
        justify="center"
        style={{ width: 96, minHeight: 96 }}
      >
        <MapLocationDot accuracyRadius={16} />
      </View>
      <View
        align="center"
        justify="center"
        style={{ width: 96, minHeight: 96 }}
      >
        <MapLocationDot accuracyRadius={32} />
      </View>
    </View>
  );
}
