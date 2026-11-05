import { useState } from "react";
import { CheckboxCards, Text, View } from "density-ui/react";

const items = [
  { value: "research", title: "Research" },
  { value: "design", title: "Design" },
  { value: "build", title: "Build" },
  { value: "review", title: "Review" },
  { value: "test", title: "Test" },
  { value: "launch", title: "Launch", disabled: true },
];

export default function CheckboxCardsRowsExample() {
  const [value, setValue] = useState(["research"]);
  return (
    <View gap="lg" padding={false}>
      <Text>1</Text>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        rows={1}
      />
      <Text>2</Text>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        rows={2}
      />
      <Text>3</Text>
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
