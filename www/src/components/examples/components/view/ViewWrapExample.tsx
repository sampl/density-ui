import { Skeleton, View } from "density-ui/react";

export default function ViewWrapExample() {
  return (
    <View orientation="horizontal" padding="none" wrap>
      <Skeleton style={{ width: "6rem" }} />
      <Skeleton style={{ width: "6rem" }} />
      <Skeleton style={{ width: "6rem" }} />
      <Skeleton style={{ width: "6rem" }} />
      <Skeleton style={{ width: "6rem" }} />
      <Skeleton style={{ width: "6rem" }} />
      <Skeleton style={{ width: "6rem" }} />
      <Skeleton style={{ width: "6rem" }} />
      <Skeleton style={{ width: "6rem" }} />
    </View>
  );
}
