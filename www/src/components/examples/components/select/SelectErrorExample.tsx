import { useState } from "react";
import { Select } from "density-ui/react";

const items = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
];

export default function SelectErrorExample() {
  const [value, setValue] = useState("weekly");
  const updateValue = (nextValue: unknown) => {
    if (typeof nextValue === "string") {
      setValue(nextValue);
    }
  };

  return (
    <Select
      errorMessage="Choose a reporting cadence."
      hint="Used for reports."
      items={items}
      label="Cadence"
      onValueChange={updateValue}
      value={value}
    />
  );
}
