import { Skeleton, View } from "density-ui/react";

export default function ViewPaddingExample() {
  return (
    <View>
      <View border="border" padding={false}>
        <Skeleton />
      </View>
      <View border="border">
        <Skeleton />
      </View>
      <View border="border" padding="lg">
        <Skeleton />
      </View>
    </View>
  );
}
