import { Text, View } from "density-ui/react";

export default function TextEmphasisExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <Text emphasis="primary">Primary text</Text>
      <Text emphasis="secondary">Secondary text</Text>
      <Text emphasis="ghost-secondary">Ghost secondary text</Text>
      <Text emphasis="ghost-tertiary">Ghost tertiary text</Text>
    </View>
  );
}
