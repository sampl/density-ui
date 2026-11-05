import { useState } from "react";
import { CheckboxCards } from "density-ui/react";

const items = [
  { value: "research", label: "Research" },
  { value: "design", label: "Design" },
  { value: "launch", label: "Launch", disabled: true },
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
