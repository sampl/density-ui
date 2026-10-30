import { Panel, ResizeRail, View } from "density-ui/react";

export default function ResizeRailExample() {
  return (
    <View
      align="stretch"
      gap="none"
      orientation="horizontal"
      padding={false}
      style={{ height: "10rem" }}
    >
      <Panel border="border" style={{ flex: "1 1 0" }}>
        Sidebar
      </Panel>
      <ResizeRail />
      <Panel border="border" style={{ flex: "1 1 0" }}>
        Content
      </Panel>
    </View>
  );
}
