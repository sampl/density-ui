import { Skeleton, View } from "density-ui/react";

export default function ViewGapExample() {
  return (
    <View padding="md">
      <View
        padding="md"
        data-dn-border="border"
        gap="none"
        orientation="horizontal"
      >
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
      <View
        padding="md"
        data-dn-border="border"
        gap="2xs"
        orientation="horizontal"
      >
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
      <View
        padding="md"
        data-dn-border="border"
        gap="xs"
        orientation="horizontal"
      >
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
      <View
        padding="md"
        data-dn-border="border"
        gap="sm"
        orientation="horizontal"
      >
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
      <View
        padding="md"
        data-dn-border="border"
        gap="md"
        orientation="horizontal"
      >
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
      <View
        padding="md"
        data-dn-border="border"
        gap="lg"
        orientation="horizontal"
      >
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
      <View
        padding="md"
        data-dn-border="border"
        gap="xl"
        orientation="horizontal"
      >
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
      <View
        padding="md"
        data-dn-border="border"
        gap="2xl"
        orientation="horizontal"
      >
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
      <View
        padding="md"
        data-dn-border="border"
        gap="3xl"
        orientation="horizontal"
      >
        <Skeleton style={{ width: "6rem" }} />
        <Skeleton style={{ width: "6rem" }} />
      </View>
    </View>
  );
}
