import { MapScale, View } from "density-ui/react";

export default function MapScaleWidthExample() {
  return (
    <View align="start" gap="lg" orientation="horizontal" padding={false} wrap>
      <MapScale metersPerPixel={2} maxWidth={72} />
      <MapScale metersPerPixel={2} maxWidth={120} />
    </View>
  );
}
