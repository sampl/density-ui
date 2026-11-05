import { useState } from "react";
import { CheckboxCards, Label, View } from "density-ui/react";

const items = [
  { value: "research", label: "Research" },
  { value: "design", label: "Design" },
  { value: "launch", label: "Launch", disabled: true },
];

export default function CheckboxCardsGapExample() {
  const [value, setValue] = useState(["research"]);
  return (
    <View gap="lg" padding={false}>
      <Label>none</Label>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        gap="none"
      />
      <Label>2xs</Label>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        gap="2xs"
      />
      <Label>xs</Label>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        gap="xs"
      />
      <Label>sm</Label>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        gap="sm"
      />
      <Label>md</Label>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        gap="md"
      />
      <Label>lg</Label>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        gap="lg"
      />
      <Label>xl</Label>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        gap="xl"
      />
      <Label>2xl</Label>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        gap="2xl"
      />
      <Label>3xl</Label>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        gap="3xl"
      />
    </View>
  );
}
