import { useState } from "react";
import { CheckboxCards, Label, View } from "density-ui/react";

const items = [
  { value: "research", label: "Research" },
  { value: "design", label: "Design" },
  { value: "build", label: "Build" },
  { value: "review", label: "Review" },
  { value: "test", label: "Test" },
  { value: "launch", label: "Launch", disabled: true },
];

export default function CheckboxCardsRowsExample() {
  const [value, setValue] = useState(["research"]);
  return (
    <View gap="lg" padding={false}>
      <Label>1</Label>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        rows={1}
      />
      <Label>2</Label>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        rows={2}
      />
      <Label>3</Label>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        rows={3}
      />
    </View>
  );
}
