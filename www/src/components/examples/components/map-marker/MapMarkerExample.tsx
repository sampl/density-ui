import { MapMarker, View } from "density-ui/react";

export default function MapMarkerExample() {
  return (
    <View
      depth={-1}
      padding={false}
      style={{ position: "relative", width: "100%", minHeight: "5rem" }}
    >
      <MapMarker
        color="blue"
        label="Station"
        style={{ position: "absolute", left: "35%", top: "50%" }}
      />
    </View>
  );
}
