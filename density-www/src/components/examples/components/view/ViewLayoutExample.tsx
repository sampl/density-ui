import { Skeleton, View } from "density-base-ui";

export default function ViewLayoutExample() {
  return (
    <View>
      <View layout="flex" orientation="horizontal">
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
      <View layout="grid" orientation="horizontal">
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
    </View>
  );
}
