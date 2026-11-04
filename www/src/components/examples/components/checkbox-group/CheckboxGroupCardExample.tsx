import { useState } from "react";
import { CheckboxGroup } from "density-ui/react";

export default function CheckboxGroupCardExample() {
  const [phases, setPhases] = useState(["research"]);

  return (
    <CheckboxGroup
      aria-label="Project phases"
      card
      items={[
        { value: "research", label: "Research" },
        { value: "design", label: "Design" },
        { value: "launch", label: "Launch", disabled: true },
      ]}
      value={phases}
      onValueChange={setPhases}
    />
  );
}
