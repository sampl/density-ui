import { Skeleton, View } from "density-ui/react";

export default function ViewBorderExample() {
  return (
    <View padding="md">
      <View padding="md">
        <Skeleton />
      </View>
      <View padding="md" border="border">
        <Skeleton />
      </View>
      <View padding="md" border="none">
        <Skeleton />
      </View>
    </View>
  );
}
