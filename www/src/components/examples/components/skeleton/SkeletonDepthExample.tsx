import { Skeleton, View } from "density-ui/react";

export default function SkeletonDepthExample() {
  return (
    <View padding="md" border="none" depth={0}>
      <View padding="md" border="none" depth={-2}>
        <Skeleton />
      </View>
      <View padding="md" border="none" depth={-1}>
        <Skeleton />
      </View>
      <View padding="md" border="none" depth={0}>
        <Skeleton />
      </View>
      <View padding="md" border="none" depth={1}>
        <Skeleton />
      </View>
      <View padding="md" border="none" depth={2}>
        <Skeleton />
      </View>
    </View>
  );
}
