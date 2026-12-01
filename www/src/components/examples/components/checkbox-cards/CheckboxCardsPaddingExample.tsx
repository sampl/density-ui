import { useState } from "react";
import { CheckboxCards, Text, View } from "density-ui/react";

const items = [
  { value: "research", title: "Research" },
  { value: "design", title: "Design" },
];

export default function CheckboxCardsPaddingExample() {
  const [value, setValue] = useState(["research"]);
  return (
    <View padding="none" gap="lg">
      <Text>None</Text>
      <CheckboxCards
        aria-label="None padding"
        items={items}
        value={value}
        onValueChange={setValue}
        padding="none"
      />
      <Text>Small</Text>
      <CheckboxCards
        aria-label="Small padding"
        items={items}
        value={value}
        onValueChange={setValue}
        padding="sm"
      />
      <Text>Medium</Text>
      <CheckboxCards
        aria-label="Medium padding"
        items={items}
        value={value}
        onValueChange={setValue}
        padding="md"
      />
      <Text>Large</Text>
      <CheckboxCards
        aria-label="Large padding"
        items={items}
        value={value}
        onValueChange={setValue}
        padding="lg"
      />
    </View>
  );
}
