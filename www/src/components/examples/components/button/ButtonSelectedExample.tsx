import { Button, View } from "density-ui/react";

export default function ButtonSelectedExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
      <Button type="button" emphasis="primary" selected>
        Primary
      </Button>
      <Button type="button" emphasis="secondary" selected>
        Secondary
      </Button>
      <Button type="button" emphasis="outline" selected>
        Outline
      </Button>
      <Button type="button" emphasis="ghost-primary" selected>
        Ghost primary
      </Button>
      <Button type="button" emphasis="ghost-secondary" selected>
        Ghost secondary
      </Button>
      <Button type="button" emphasis="ghost-tertiary" selected>
        Ghost tertiary
      </Button>
    </View>
  );
}
