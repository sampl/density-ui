import { ResizeRail, View } from "density-ui/react";

export default function ResizeRailExample() {
  return (
    <View
      align="stretch"
      gap="none"
      orientation="horizontal"
      padding="none"
      style={{ height: "10rem" }}
    >
      <View padding="md" depth={0} border="border" style={{ flex: "1 1 0" }}>
        Sidebar
      </View>
      <ResizeRail />
      <View padding="md" depth={0} border="border" style={{ flex: "1 1 0" }}>
        Content
      </View>
    </View>
  );
}
