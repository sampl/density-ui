import { MapScale, View } from "density-ui/react";

export default function MapScaleSizeExample() {
  return (
    <View align="start" gap="lg" orientation="horizontal" padding={false} wrap>
      <MapScale metersPerPixel={2} size="2xs" />
      <MapScale metersPerPixel={2} size="xs" />
      <MapScale metersPerPixel={2} size="sm" />
      <MapScale metersPerPixel={2} size="md" />
      <MapScale metersPerPixel={2} size="lg" />
      <MapScale metersPerPixel={2} size="xl" />
      <MapScale metersPerPixel={2} size="2xl" />
      <MapScale metersPerPixel={2} size="3xl" />
    </View>
  );
}
