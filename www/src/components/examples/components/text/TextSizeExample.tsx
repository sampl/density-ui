import { Text, View } from "density-ui/react";

export default function TextSizeExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <Text size="2xs">2xs text</Text>
      <Text size="xs">xs text</Text>
      <Text size="sm">sm text</Text>
      <Text size="md">md text</Text>
      <Text size="lg">lg text</Text>
      <Text size="xl">xl text</Text>
      <Text size="2xl">2xl text</Text>
      <Text size="3xl">3xl text</Text>
    </View>
  );
}
