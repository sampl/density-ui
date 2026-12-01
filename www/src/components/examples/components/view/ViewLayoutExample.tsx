import { Skeleton, View } from "density-ui/react";

export default function ViewLayoutExample() {
  return (
    <View padding="md">
      <View padding="md" layout="flex" orientation="horizontal">
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
      <View padding="md" layout="grid" orientation="horizontal">
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
    </View>
  );
}
