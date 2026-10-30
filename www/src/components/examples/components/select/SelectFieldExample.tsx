import { useState } from "react";
import { Select } from "density-ui/react";
const items = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
];
export default function SelectFieldExample() {
  const [value, setValue] = useState("weekly");
  const updateValue = (nextValue: unknown) => {
    if (typeof nextValue === "string") {
      setValue(nextValue);
    }
  };

  return (
    <Select
      label="Cadence"
      hint="Used for reports."
      items={items}
      onValueChange={updateValue}
      value={value}
    />
  );
}
