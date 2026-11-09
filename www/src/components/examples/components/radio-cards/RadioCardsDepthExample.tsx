import { useState } from "react";
import { RadioCards, Text, View } from "density-ui/react";

const items = [
  { value: "research", title: "Research" },
  { value: "design", title: "Design" },
  { value: "launch", title: "Launch", disabled: true },
];

export default function RadioCardsDepthExample() {
  const [value, setValue] = useState("research");
  return (
    <View gap="lg" padding={false}>
      <Text>-2</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        depth={-2}
      />
      <Text>-1</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        depth={-1}
      />
      <Text>0</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        depth={0}
      />
      <Text>1</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        depth={1}
      />
      <Text>2</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        depth={2}
      />
    </View>
  );
}
