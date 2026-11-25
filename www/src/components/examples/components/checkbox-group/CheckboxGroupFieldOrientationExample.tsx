import { CheckboxGroup, Separator, View } from "density-ui/react";

const items = [
  { value: "one", title: "One" },
  { value: "two", title: "Two" },
];

export default function CheckboxGroupFieldOrientationExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <CheckboxGroup
        items={items}
        label="Vertical field"
        hint="The field copy stacks above the options."
        fieldOrientation="vertical"
      />
      <Separator />
      <CheckboxGroup
        items={items}
        label="Horizontal field"
        hint="The field copy sits beside the options."
        fieldOrientation="horizontal"
      />
    </View>
  );
}
