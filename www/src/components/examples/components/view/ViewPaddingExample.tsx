import { Skeleton, View } from "density-ui/react";

export default function ViewPaddingExample() {
  return (
    <View padding="md">
      <View padding="none" border="border">
        <Skeleton />
      </View>
      <View padding="sm" border="border">
        <Skeleton />
      </View>
      <View padding="md" border="border">
        <Skeleton />
      </View>
      <View padding="lg" border="border">
        <Skeleton />
      </View>
    </View>
  );
}
