import { Skeleton, View } from "density-ui/react";

export default function ViewDepthExample() {
  return (
    <View>
      <View depth={-2}>
        <Skeleton />
      </View>
      <View depth={-1}>
        <Skeleton />
      </View>
      <View depth={0}>
        <Skeleton />
      </View>
      <View depth={1}>
        <Skeleton />
      </View>
      <View depth={2}>
        <Skeleton />
      </View>
    </View>
  );
}
