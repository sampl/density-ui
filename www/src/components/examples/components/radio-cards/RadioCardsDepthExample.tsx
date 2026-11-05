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
      <Text>1</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        depth="1"
      />
      <Text>2</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        depth="2"
      />
      <Text>3</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        depth="3"
      />
      <Text>4</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        depth="4"
      />
      <Text>5</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        depth="5"
      />
      <Text>6</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        depth="6"
      />
      <Text>7</Text>
      <RadioCards
        aria-label="Project phases"
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") setValue(nextValue);
        }}
        depth="7"
      />
    </View>
  );
}
