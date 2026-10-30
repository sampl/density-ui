import { Heading, View } from "density-ui/react";

export default function HeadingSizeExample() {
  return (
    <View
      layout="grid"
      padding={false}
      style={{ gap: "var(--dn-size-current-gap)", width: "100%" }}
    >
      <Heading size="2xs" title="2xs" subtitle="Smallest heading" />
      <Heading size="xs" title="xs" subtitle="Extra-small heading" />
      <Heading size="sm" title="sm" subtitle="Small heading" />
      <Heading size="md" title="md" subtitle="Medium heading" />
      <Heading size="lg" title="lg" subtitle="Large heading" />
      <Heading size="xl" title="xl" subtitle="Extra-large heading" />
      <Heading size="2xl" title="2xl" subtitle="2xl heading" />
      <Heading size="3xl" title="3xl" subtitle="3xl heading" />
    </View>
  );
}
