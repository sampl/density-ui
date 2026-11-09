import { Skeleton, View } from "density-ui/react";

export default function SkeletonDepthExample() {
  return (
    <View border="none" depth={0}>
      <View border="none" depth={-2}>
        <Skeleton />
      </View>
      <View border="none" depth={-1}>
        <Skeleton />
      </View>
      <View border="none" depth={0}>
        <Skeleton />
      </View>
      <View border="none" depth={1}>
        <Skeleton />
      </View>
      <View border="none" depth={2}>
        <Skeleton />
      </View>
    </View>
  );
}
