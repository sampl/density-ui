import { Label, View } from "density-ui/react";

export default function LabelEmphasisExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <Label emphasis="primary">Primary label</Label>
      <Label emphasis="secondary">Secondary label</Label>
      <Label emphasis="ghost-secondary">Ghost secondary label</Label>
      <Label emphasis="ghost-tertiary">Ghost tertiary label</Label>
    </View>
  );
}
