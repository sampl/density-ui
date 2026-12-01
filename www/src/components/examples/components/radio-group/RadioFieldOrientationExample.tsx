import { RadioGroup, Separator, View } from "density-ui/react";

const items = [{ value: "on", title: "Enabled" }];

export default function RadioFieldOrientationExample() {
  return (
    <View padding="md">
      <RadioGroup
        fieldOrientation="vertical"
        label="Vertical"
        items={items}
        value="on"
      />
      <Separator />
      <RadioGroup
        fieldOrientation="horizontal"
        label="Horizontal"
        items={items}
        value="on"
      />
    </View>
  );
}
