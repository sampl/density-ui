import { useState } from "react";
import { RadioCards, Text, View } from "density-ui/react";

const items = [
  { value: "research", title: "Research" },
  { value: "design", title: "Design" },
];

export default function RadioCardsPaddingExample() {
  const [value, setValue] = useState("research");
  return (
    <View padding="none" gap="lg">
      <Text>None</Text>
      <RadioCards
        aria-label="None padding"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        padding="none"
      />
      <Text>Small</Text>
      <RadioCards
        aria-label="Small padding"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        padding="sm"
      />
      <Text>Medium</Text>
      <RadioCards
        aria-label="Medium padding"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        padding="md"
      />
      <Text>Large</Text>
      <RadioCards
        aria-label="Large padding"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        padding="lg"
      />
    </View>
  );
}
