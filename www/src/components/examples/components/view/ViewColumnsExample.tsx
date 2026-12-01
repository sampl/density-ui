import { Skeleton, View } from "density-ui/react";

export default function ViewColumnsExample() {
  return (
    <View padding="md" layout="grid" columns={2}>
      <Skeleton />
      <Skeleton />
      <Skeleton />
    </View>
  );
}
