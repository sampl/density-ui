import { Skeleton, View } from "density-ui/react";

export default function ViewSizeExample() {
  return (
    <View aria-label="View sizes" border="none" depth={0}>
      <View depth={0} border="border" size="2xs">
        <Skeleton />
      </View>
      <View depth={0} border="border" size="xs">
        <Skeleton />
      </View>
      <View depth={0} border="border" size="sm">
        <Skeleton />
      </View>
      <View depth={0} border="border" size="md">
        <Skeleton />
      </View>
      <View depth={0} border="border" size="lg">
        <Skeleton />
      </View>
      <View depth={0} border="border" size="xl">
        <Skeleton />
      </View>
      <View depth={0} border="border" size="2xl">
        <Skeleton />
      </View>
      <View depth={0} border="border" size="3xl">
        <Skeleton />
      </View>
    </View>
  );
}
