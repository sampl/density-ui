import { useState } from "react";
import { CheckboxCards } from "density-ui/react";

const items = [
  { value: "research", title: "Research" },
  { value: "design", title: "Design" },
  { value: "launch", title: "Launch", disabled: true },
];

export default function CheckboxCardsErrorExample() {
  const [value, setValue] = useState(["research"]);
  return (
    <CheckboxCards
      aria-label="Project phases"
      items={items}
      value={value}
      onValueChange={setValue}
      label="Project phases"
      errorMessage="Choose an available phase"
    />
  );
}
