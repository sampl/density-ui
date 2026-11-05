import { useState } from "react";
import { CheckboxCards, Text, View } from "density-ui/react";

const items = [
  { value: "research", title: "Research" },
  { value: "design", title: "Design" },
  { value: "launch", title: "Launch", disabled: true },
];

export default function CheckboxCardsSizeExample() {
  const [value, setValue] = useState(["research"]);
  return (
    <View gap="lg" padding={false}>
      <Text>2xs</Text>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        size="2xs"
      />
      <Text>xs</Text>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        size="xs"
      />
      <Text>sm</Text>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        size="sm"
      />
      <Text>md</Text>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        size="md"
      />
      <Text>lg</Text>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        size="lg"
      />
      <Text>xl</Text>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        size="xl"
      />
      <Text>2xl</Text>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        size="2xl"
      />
      <Text>3xl</Text>
      <CheckboxCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={setValue}
        size="3xl"
      />
    </View>
  );
}
