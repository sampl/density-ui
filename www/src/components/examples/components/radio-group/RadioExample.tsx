import { useState } from "react";
import { RadioGroup } from "density-ui/react";

export default function RadioExample() {
  const [density, setDensity] = useState("compact");
  const updateDensity = (value: unknown) => {
    if (typeof value === "string") {
      setDensity(value);
    }
  };
  return (
    <RadioGroup
      value={density}
      onValueChange={updateDensity}
      items={[
        { value: "compact", label: "Compact" },
        { value: "comfortable", label: "Comfortable" },
      ]}
    />
  );
}
