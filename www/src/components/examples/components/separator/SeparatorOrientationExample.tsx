import { Separator, Skeleton, View } from "density-ui/react";

export default function SeparatorOrientationExample() {
  return (
    <View
      align="stretch"
      orientation="horizontal"
      padding={false}
      style={{ height: "3rem" }}
    >
      <Skeleton style={{ width: "6rem", height: "100%" }} />
      <Separator orientation="vertical" />
      <Skeleton style={{ width: "6rem", height: "100%" }} />
    </View>
  );
}
