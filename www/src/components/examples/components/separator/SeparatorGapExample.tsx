import { Separator, Skeleton, View } from "density-ui/react";

export default function SeparatorGapExample() {
  return (
    <View gap="xl" padding="none">
      <View
        gap="none"
        padding="none"
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator gap="none" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding="none"
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator gap="2xs" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding="none"
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator gap="xs" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding="none"
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator gap="sm" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding="none"
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator gap="md" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding="none"
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator gap="lg" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding="none"
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator gap="xl" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding="none"
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator gap="2xl" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding="none"
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator gap="3xl" />
        <Skeleton />
      </View>
    </View>
  );
}
