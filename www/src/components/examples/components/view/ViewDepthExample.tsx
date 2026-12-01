import { Skeleton, View } from "density-ui/react";

export default function ViewDepthExample() {
  return (
    <View padding="md">
      <View padding="md" depth={-2}>
        <Skeleton />
      </View>
      <View padding="md" depth={-1}>
        <Skeleton />
      </View>
      <View padding="md" depth={0}>
        <Skeleton />
      </View>
      <View padding="md" depth={1}>
        <Skeleton />
      </View>
      <View padding="md" depth={2}>
        <Skeleton />
      </View>
    </View>
  );
}
