import { useState } from "react";
import { RadioCards, Label, View } from "density-ui/react";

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
      <Label>1</Label>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        rows={1}
      />
      <Label>2</Label>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        rows={2}
      />
      <Label>3</Label>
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
