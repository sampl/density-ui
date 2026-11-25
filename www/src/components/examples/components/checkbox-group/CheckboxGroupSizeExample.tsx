import { CheckboxGroup, Separator, View } from "density-ui/react";

const items = [
  { value: "one", title: "One" },
  { value: "two", title: "Two" },
];

export default function CheckboxGroupSizeExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <CheckboxGroup items={items} size="2xs" />
      <Separator />
      <CheckboxGroup items={items} size="xs" />
      <Separator />
      <CheckboxGroup items={items} size="sm" />
      <Separator />
      <CheckboxGroup items={items} size="md" />
      <Separator />
      <CheckboxGroup items={items} size="lg" />
      <Separator />
      <CheckboxGroup items={items} size="xl" />
      <Separator />
      <CheckboxGroup items={items} size="2xl" />
      <Separator />
      <CheckboxGroup items={items} size="3xl" />
    </View>
  );
}
