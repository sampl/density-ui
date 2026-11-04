import { MapScale, View } from "density-ui/react";

export default function MapScaleEmphasisExample() {
  return (
    <View align="start" gap="lg" orientation="horizontal" padding={false} wrap>
      <MapScale metersPerPixel={2} emphasis="primary" />
      <MapScale metersPerPixel={2} emphasis="secondary" />
      <MapScale metersPerPixel={2} emphasis="outline" />
      <MapScale metersPerPixel={2} emphasis="ghost-primary" />
      <MapScale metersPerPixel={2} emphasis="ghost-secondary" />
      <MapScale metersPerPixel={2} emphasis="ghost-tertiary" />
    </View>
  );
}
