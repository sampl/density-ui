import { MapLocationDot, View } from "density-ui/react";

export default function MapLocationDotSizeExample() {
  return (
    <View align="center" orientation="horizontal" padding={false} wrap>
      <MapLocationDot size="2xs" />
      <MapLocationDot size="xs" />
      <MapLocationDot size="sm" />
      <MapLocationDot size="md" />
      <MapLocationDot size="lg" />
      <MapLocationDot size="xl" />
      <MapLocationDot size="2xl" />
      <MapLocationDot size="3xl" />
    </View>
  );
}
