import { Separator, Skeleton, View } from "density-ui/react";

export default function SeparatorPaddingExample() {
  return (
    <View gap="xl" padding={false}>
      <View
        gap="none"
        padding={false}
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator padding="none" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding={false}
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator padding="2xs" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding={false}
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator padding="xs" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding={false}
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator padding="sm" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding={false}
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator padding="md" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding={false}
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator padding="lg" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding={false}
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator padding="xl" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding={false}
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator padding="2xl" />
        <Skeleton />
      </View>
      <View
        gap="none"
        padding={false}
        style={{ width: "12rem", maxWidth: "100%" }}
      >
        <Skeleton />
        <Separator padding="3xl" />
        <Skeleton />
      </View>
    </View>
  );
}
