import { useState } from "react";
import { RadioCards } from "density-ui/react";

const items = [
  { value: "research", title: "Research" },
  { value: "design", title: "Design" },
  { value: "launch", title: "Launch", disabled: true },
];

export default function RadioCardsHintExample() {
  const [value, setValue] = useState("research");
  return (
    <RadioCards
      aria-label="Project phases"
      items={items}
      value={value}
      onValueChange={(nextValue) => {
        if (typeof nextValue === "string") setValue(nextValue);
      }}
      label="Project phases"
      hint="Choose the phases your team needs"
    />
  );
}
