import { useState } from "react";
import { RadioCards, Text, View } from "density-ui/react";

const items = [
  { value: "research", label: "Research" },
  { value: "design", label: "Design" },
  { value: "launch", label: "Launch", disabled: true },
];

export default function RadioCardsGapExample() {
  const [value, setValue] = useState("research");
  return (
    <View gap="lg" padding={false}>
      <Text>none</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        gap="none"
      />
      <Text>2xs</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        gap="2xs"
      />
      <Text>xs</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        gap="xs"
      />
      <Text>sm</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        gap="sm"
      />
      <Text>md</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        gap="md"
      />
      <Text>lg</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        gap="lg"
      />
      <Text>xl</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        gap="xl"
      />
      <Text>2xl</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        gap="2xl"
      />
      <Text>3xl</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        gap="3xl"
      />
    </View>
  );
}
