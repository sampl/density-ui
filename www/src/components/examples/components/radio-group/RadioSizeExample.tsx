import { RadioGroup, View } from "density-ui/react";

const items = [{ value: "on", title: "Enabled" }];

export default function RadioSizeExample() {
  return (
    <View padding="md">
      <RadioGroup aria-label="2xs radio" items={items} size="2xs" value="on" />
      <RadioGroup aria-label="xs radio" items={items} size="xs" value="on" />
      <RadioGroup aria-label="sm radio" items={items} size="sm" value="on" />
      <RadioGroup aria-label="md radio" items={items} size="md" value="on" />
      <RadioGroup aria-label="lg radio" items={items} size="lg" value="on" />
      <RadioGroup aria-label="xl radio" items={items} size="xl" value="on" />
      <RadioGroup aria-label="2xl radio" items={items} size="2xl" value="on" />
      <RadioGroup aria-label="3xl radio" items={items} size="3xl" value="on" />
    </View>
  );
}
