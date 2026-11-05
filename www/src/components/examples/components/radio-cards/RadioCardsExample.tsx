import { useState } from "react";
import { RadioCards } from "density-ui/react";

export default function RadioCardsExample() {
  const [value, setValue] = useState("research");

  return (
    <RadioCards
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
      onValueChange={(nextValue) => {
        if (typeof nextValue === "string") setValue(nextValue);
      }}
    />
  );
}
