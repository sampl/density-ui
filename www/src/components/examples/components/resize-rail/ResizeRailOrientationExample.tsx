import { Panel, ResizeRail, View } from "density-ui/react";

export default function ResizeRailOrientationExample() {
  return (
    <View
      align="stretch"
      gap="none"
      padding={false}
      style={{ height: "10rem" }}
    >
      <Panel border="border" style={{ flex: "1 1 0" }}>
        Header
      </Panel>
      <ResizeRail orientation="horizontal" />
      <Panel border="border" style={{ flex: "1 1 0" }}>
        Content
      </Panel>
    </View>
  );
}
