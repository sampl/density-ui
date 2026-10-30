import { View } from "density-ui/react";

export default function BorderExample() {
  return (
    <View align="start" gap="sm" padding={false}>
      <div data-dn-border="none" data-dn-depth="1" style={{ padding: "12px" }}>
        none
      </div>
      <div
        data-dn-border="border"
        data-dn-depth="1"
        style={{ padding: "12px" }}
      >
        border
      </div>
    </View>
  );
}
