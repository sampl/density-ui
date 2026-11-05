import { useState } from "react";
import { RadioCards } from "density-ui/react";

const items = [
  { value: "research", label: "Research" },
  { value: "design", label: "Design" },
  { value: "launch", label: "Launch", disabled: true },
];

export default function RadioCardsLabelExample() {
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
    />
  );
}
