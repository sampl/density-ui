import { useState } from "react";
import { RadioCards, Text, View } from "density-ui/react";

const items = [
  { value: "research", label: "Research" },
  { value: "design", label: "Design" },
  { value: "build", label: "Build" },
  { value: "review", label: "Review" },
  { value: "test", label: "Test" },
  { value: "launch", label: "Launch", disabled: true },
];

export default function RadioCardsRowsExample() {
  const [value, setValue] = useState("research");
  return (
    <View gap="lg" padding={false}>
      <Text>1</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        rows={1}
      />
      <Text>2</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        rows={2}
      />
      <Text>3</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        rows={3}
      />
    </View>
  );
}
