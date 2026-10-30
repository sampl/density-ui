import { Close, View } from "density-ui/react";

export default function CloseSizeExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
      <Close size="2xs" />
      <Close size="xs" />
      <Close size="sm" />
      <Close size="md" />
      <Close size="lg" />
      <Close size="xl" />
      <Close size="2xl" />
      <Close size="3xl" />
    </View>
  );
}
