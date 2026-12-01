import { ResizeRail, View } from "density-ui/react";

export default function ResizeRailCatalogExample() {
  return (
    <div style={{ width: "12rem", maxWidth: "100%" }}>
      <View
        align="stretch"
        gap="none"
        orientation="horizontal"
        padding="none"
        style={{ height: "10rem" }}
      >
        <View
          padding="md"
          depth={0}
          border="border"
          style={{ flex: "1 1 0" }}
        />
        <ResizeRail />
        <View
          padding="md"
          depth={0}
          border="border"
          style={{ flex: "1 1 0" }}
        />
      </View>
    </div>
  );
}
