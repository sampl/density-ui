import { Spinner, View } from "density-ui/react";

export default function SpinnerSizeExample() {
  return (
    <View align="center" gap="xl" orientation="horizontal" padding={false} wrap>
      <Spinner label="2xs" size="2xs" />
      <Spinner label="xs" size="xs" />
      <Spinner label="sm" size="sm" />
      <Spinner label="md" size="md" />
      <Spinner label="lg" size="lg" />
      <Spinner label="xl" size="xl" />
      <Spinner label="2xl" size="2xl" />
      <Spinner label="3xl" size="3xl" />
    </View>
  );
}
