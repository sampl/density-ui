import { useState } from "react";
import { CheckboxCards } from "density-ui/react";

export default function CheckboxCardsExample() {
  const [value, setValue] = useState(["research"]);

  return (
    <CheckboxCards
      aria-label="Project phases"
      items={[
        {
          value: "research",
          title: "Research",
          subtitle: "Understand the problem",
        },
        {
          value: "design",
          title: "Design",
          subtitle: "Explore a solution",
        },
        { value: "launch", title: "Launch", disabled: true },
      ]}
      value={value}
      onValueChange={setValue}
    />
  );
}
