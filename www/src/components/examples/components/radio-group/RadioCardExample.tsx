import { useState } from "react";
import { RadioGroup } from "density-ui/react";

export default function RadioCardExample() {
  const [density, setDensity] = useState("compact");

  return (
    <RadioGroup
      aria-label="Display density"
      card
      items={[
        { value: "compact", label: "Compact" },
        { value: "comfortable", label: "Comfortable" },
        { value: "spacious", label: "Spacious", disabled: true },
      ]}
      value={density}
      onValueChange={(value) => {
        if (typeof value === "string") {
          setDensity(value);
        }
      }}
    />
  );
}
