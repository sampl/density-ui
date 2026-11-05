import { useState } from "react";
import { RadioCards, Text, View } from "density-ui/react";

const items = [
  { value: "research", title: "Research" },
  { value: "design", title: "Design" },
  { value: "build", title: "Build" },
  { value: "review", title: "Review" },
  { value: "test", title: "Test" },
  { value: "launch", title: "Launch", disabled: true },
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
