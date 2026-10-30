import { Skeleton, View } from "density-ui/react";

export default function ViewAlignExample() {
  return (
    <View>
      <View align="start" orientation="horizontal">
        <Skeleton size="sm" style={{ width: "6rem" }} />
        <Skeleton size="lg" style={{ width: "6rem" }} />
      </View>
      <View align="center" orientation="horizontal">
        <Skeleton size="sm" style={{ width: "6rem" }} />
        <Skeleton size="lg" style={{ width: "6rem" }} />
      </View>
      <View align="end" orientation="horizontal">
        <Skeleton size="sm" style={{ width: "6rem" }} />
        <Skeleton size="lg" style={{ width: "6rem" }} />
      </View>
      <View align="stretch" orientation="horizontal">
        <Skeleton size="sm" style={{ width: "6rem" }} />
        <Skeleton size="lg" style={{ width: "6rem" }} />
      </View>
      <View align="baseline" orientation="horizontal">
        <Skeleton size="sm" style={{ width: "6rem" }} />
        <Skeleton size="lg" style={{ width: "6rem" }} />
      </View>
    </View>
  );
}
