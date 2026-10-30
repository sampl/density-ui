import { Button, View } from "density-ui/react";

export default function ButtonSizeExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
      <Button type="button" size="2xs">
        2xs
      </Button>
      <Button type="button" size="xs">
        xs
      </Button>
      <Button type="button" size="sm">
        sm
      </Button>
      <Button type="button" size="md">
        md
      </Button>
      <Button type="button" size="lg">
        lg
      </Button>
      <Button type="button" size="xl">
        xl
      </Button>
      <Button type="button" size="2xl">
        2xl
      </Button>
      <Button type="button" size="3xl">
        3xl
      </Button>
    </View>
  );
}
