import { MapCompass, View } from "density-ui/react";

export default function MapCompassSizeExample() {
  return (
    <View align="center" orientation="horizontal" padding={false} wrap>
      <MapCompass angle={45} size="2xs" />
      <MapCompass angle={45} size="xs" />
      <MapCompass angle={45} size="sm" />
      <MapCompass angle={45} size="md" />
      <MapCompass angle={45} size="lg" />
      <MapCompass angle={45} size="xl" />
      <MapCompass angle={45} size="2xl" />
      <MapCompass angle={45} size="3xl" />
    </View>
  );
}
