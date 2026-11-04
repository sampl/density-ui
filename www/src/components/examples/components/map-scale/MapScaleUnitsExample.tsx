import { MapScale, View } from "density-ui/react";

export default function MapScaleUnitsExample() {
  return (
    <View align="start" gap="lg" orientation="horizontal" padding={false} wrap>
      <MapScale metersPerPixel={8} units="metric" />
      <MapScale metersPerPixel={8} units="imperial" />
    </View>
  );
}
