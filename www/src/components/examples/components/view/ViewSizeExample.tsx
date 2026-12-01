import { Skeleton, View } from "density-ui/react";

export default function ViewSizeExample() {
  return (
    <View padding="md" aria-label="View sizes" border="none" depth={0}>
      <View padding="md" depth={0} border="border" size="2xs">
        <Skeleton />
      </View>
      <View padding="md" depth={0} border="border" size="xs">
        <Skeleton />
      </View>
      <View padding="md" depth={0} border="border" size="sm">
        <Skeleton />
      </View>
      <View padding="md" depth={0} border="border" size="md">
        <Skeleton />
      </View>
      <View padding="md" depth={0} border="border" size="lg">
        <Skeleton />
      </View>
      <View padding="md" depth={0} border="border" size="xl">
        <Skeleton />
      </View>
      <View padding="md" depth={0} border="border" size="2xl">
        <Skeleton />
      </View>
      <View padding="md" depth={0} border="border" size="3xl">
        <Skeleton />
      </View>
    </View>
  );
}
