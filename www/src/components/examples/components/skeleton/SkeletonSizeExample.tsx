import { Skeleton, View } from "density-ui/react";

export default function SkeletonSizeExample() {
  return (
    <View padding="md">
      <Skeleton size="2xs" style={{ width: "6rem" }} />
      <Skeleton size="xs" style={{ width: "6rem" }} />
      <Skeleton size="sm" style={{ width: "6rem" }} />
      <Skeleton size="md" style={{ width: "6rem" }} />
      <Skeleton size="lg" style={{ width: "6rem" }} />
      <Skeleton size="xl" style={{ width: "6rem" }} />
      <Skeleton size="2xl" style={{ width: "6rem" }} />
      <Skeleton size="3xl" style={{ width: "6rem" }} />
    </View>
  );
}
