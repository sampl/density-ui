import { Skeleton, View } from "density-base-ui";

export default function ViewWrapExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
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
