import { Badge, View } from "density-ui/react";

export default function BadgeEmphasisExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding={false} wrap>
      <Badge emphasis="primary">Primary</Badge>
      <Badge emphasis="secondary">Secondary</Badge>
      <Badge emphasis="outline">Outline</Badge>
      <Badge emphasis="ghost-primary">Ghost primary</Badge>
      <Badge emphasis="ghost-secondary">Ghost secondary</Badge>
      <Badge emphasis="ghost-tertiary">Ghost tertiary</Badge>
    </View>
  );
}
