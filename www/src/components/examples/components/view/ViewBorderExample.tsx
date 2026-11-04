import { Skeleton, View } from "density-ui/react";

export default function ViewBorderExample() {
  return (
    <View>
      <View>
        <Skeleton />
      </View>
      <View border="border">
        <Skeleton />
      </View>
      <View border="none">
        <Skeleton />
      </View>
    </View>
  );
}
