import { useState } from "react";
import { CheckboxCards, Label, View } from "density-ui/react";

const items = [
  { value: "research", label: "Research" },
  { value: "design", label: "Design" },
  { value: "launch", label: "Launch", disabled: true },
];

export default function CheckboxCardsFieldOrientationExample() {
  const [value, setValue] = useState(["research"]);
  return (
    <View gap="lg" padding={false}>
      <Label>vertical</Label>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        fieldOrientation="vertical"
        label="Project phases"
      />
      <Label>horizontal</Label>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        fieldOrientation="horizontal"
        label="Project phases"
      />
    </View>
  );
}
