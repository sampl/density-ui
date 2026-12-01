import { Skeleton, View } from "density-ui/react";

export default function ViewAlignExample() {
  return (
    <View padding="md">
      <View padding="md" align="start" orientation="horizontal">
        <Skeleton size="sm" style={{ width: "6rem" }} />
        <Skeleton size="lg" style={{ width: "6rem" }} />
      </View>
      <View padding="md" align="center" orientation="horizontal">
        <Skeleton size="sm" style={{ width: "6rem" }} />
        <Skeleton size="lg" style={{ width: "6rem" }} />
      </View>
      <View padding="md" align="end" orientation="horizontal">
        <Skeleton size="sm" style={{ width: "6rem" }} />
        <Skeleton size="lg" style={{ width: "6rem" }} />
      </View>
      <View padding="md" align="stretch" orientation="horizontal">
        <Skeleton size="sm" style={{ width: "6rem" }} />
        <Skeleton size="lg" style={{ width: "6rem" }} />
      </View>
      <View padding="md" align="baseline" orientation="horizontal">
        <Skeleton size="sm" style={{ width: "6rem" }} />
        <Skeleton size="lg" style={{ width: "6rem" }} />
      </View>
    </View>
  );
}
