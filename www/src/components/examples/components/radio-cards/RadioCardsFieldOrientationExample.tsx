import { useState } from "react";
import { RadioCards, Label, View } from "density-ui/react";

const items = [
  { value: "research", label: "Research" },
  { value: "design", label: "Design" },
  { value: "launch", label: "Launch", disabled: true },
];

export default function RadioCardsFieldOrientationExample() {
  const [value, setValue] = useState("research");
  return (
    <View gap="lg" padding={false}>
      <Label>vertical</Label>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        fieldOrientation="vertical"
        label="Project phases"
      />
      <Label>horizontal</Label>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        fieldOrientation="horizontal"
        label="Project phases"
      />
    </View>
  );
}
