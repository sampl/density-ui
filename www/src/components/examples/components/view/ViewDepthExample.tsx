import { Skeleton, View } from "density-ui/react";

export default function ViewDepthExample() {
  return (
    <View>
      <View depth="1">
        <Skeleton />
      </View>
      <View depth="2">
        <Skeleton />
      </View>
      <View depth="3">
        <Skeleton />
      </View>
      <View depth="4">
        <Skeleton />
      </View>
      <View depth="5">
        <Skeleton />
      </View>
      <View depth="6">
        <Skeleton />
      </View>
      <View depth="7">
        <Skeleton />
      </View>
    </View>
  );
}
