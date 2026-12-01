import { Skeleton, View } from "density-ui/react";

export default function SkeletonPulseExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding="none" wrap>
      <Skeleton style={{ width: "10rem" }} />
      <Skeleton pulse={false} style={{ width: "10rem" }} />
    </View>
  );
}
