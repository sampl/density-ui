import { Skeleton, View } from "density-ui/react";

export default function ViewOrientationExample() {
  return (
    <View padding="md">
      <View padding="md" orientation="horizontal">
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
      <View padding="md" orientation="vertical">
        <Skeleton />
        <Skeleton />
      </View>
    </View>
  );
}
