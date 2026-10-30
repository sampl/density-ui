import { Button, View } from "density-ui/react";

export default function ButtonShapeExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
      <Button type="button">Default</Button>
      <Button type="button" radius="full">
        Pill
      </Button>
      <Button type="button" square aria-label="Square button">
        +
      </Button>
      <Button type="button" radius="full" square aria-label="Round button">
        +
      </Button>
    </View>
  );
}
