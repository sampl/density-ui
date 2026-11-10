import { Badge, View } from "density-ui/react";

export default function BadgeEmphasisExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding={false} wrap>
      <Badge emphasis="primary">Primary</Badge>
      <Badge emphasis="secondary">Secondary</Badge>
      <Badge appearance="outline" emphasis="primary">
        Outline
      </Badge>
      <Badge appearance="ghost" emphasis="primary">
        Ghost primary
      </Badge>
      <Badge appearance="ghost" emphasis="secondary">
        Ghost secondary
      </Badge>
      <Badge appearance="ghost" emphasis="tertiary">
        Ghost tertiary
      </Badge>
    </View>
  );
}
