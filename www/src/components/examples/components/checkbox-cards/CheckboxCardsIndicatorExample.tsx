import { useState } from "react";
import { CheckboxCards, Text, View } from "density-ui/react";

const items = [
  { value: "research", title: "Research" },
  { value: "design", title: "Design" },
  { value: "launch", title: "Launch", disabled: true },
];

export default function CheckboxCardsIndicatorExample() {
  const [value, setValue] = useState(["research"]);
  return (
    <View gap="lg" padding={false}>
      <Text>Hidden</Text>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        showIndicator={false}
      />
      <Text>Visible</Text>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        showIndicator
      />
    </View>
  );
}
