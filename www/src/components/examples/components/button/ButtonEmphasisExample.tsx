import { Button, View } from "density-ui/react";

export default function ButtonEmphasisExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
      <Button type="button" emphasis="primary">
        Primary
      </Button>
      <Button type="button" emphasis="secondary">
        Secondary
      </Button>
      <Button type="button" emphasis="outline">
        Outline
      </Button>
      <Button type="button" emphasis="ghost-primary">
        Ghost primary
      </Button>
      <Button type="button" emphasis="ghost-secondary">
        Ghost secondary
      </Button>
      <Button type="button" emphasis="ghost-tertiary">
        Ghost tertiary
      </Button>
    </View>
  );
}
