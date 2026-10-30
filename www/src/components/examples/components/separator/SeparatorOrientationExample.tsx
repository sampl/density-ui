import { Separator, View } from "density-ui/react";

export default function SeparatorOrientationExample() {
  return (
    <View
      align="stretch"
      orientation="horizontal"
      padding={false}
      style={{ height: "12rem" }}
    >
      <span>Before</span>
      <Separator orientation="vertical" />
      <span>After</span>
    </View>
  );
}
