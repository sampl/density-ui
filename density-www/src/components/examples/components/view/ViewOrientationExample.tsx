import { Skeleton, View } from "density-base-ui";

export default function ViewOrientationExample() {
  return (
    <View>
      <View orientation="horizontal">
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
      <View orientation="vertical">
        <Skeleton />
        <Skeleton />
      </View>
    </View>
  );
}
