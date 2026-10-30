import { useState } from "react";
import { Select } from "density-ui/react";
export default function SelectPlaceholderExample() {
  const [value, setValue] = useState<string | null>(null);
  const updateValue = (nextValue: unknown) => {
    if (typeof nextValue === "string") {
      setValue(nextValue);
    }
  };

  return (
    <Select
      items={[
        { value: "daily", label: "Daily" },
        { value: "weekly", label: "Weekly" },
      ]}
      onValueChange={updateValue}
      placeholder="Choose cadence"
      value={value}
    />
  );
}
