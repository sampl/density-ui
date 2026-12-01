import { ResizeRail, View } from "density-ui/react";

export default function ResizeRailOrientationExample() {
  return (
    <View align="stretch" gap="none" padding="none" style={{ height: "10rem" }}>
      <View padding="md" depth={0} border="border" style={{ flex: "1 1 0" }}>
        Header
      </View>
      <ResizeRail orientation="horizontal" />
      <View padding="md" depth={0} border="border" style={{ flex: "1 1 0" }}>
        Content
      </View>
    </View>
  );
}
