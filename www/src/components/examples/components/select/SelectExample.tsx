import { useState } from "react";
import { Select } from "density-ui/react";

export default function SelectExample() {
  const [value, setValue] = useState("weekly");
  const updateValue = (nextValue: unknown) => {
    if (typeof nextValue === "string") {
      setValue(nextValue);
    }
  };

  return (
    <Select
      value={value}
      onValueChange={updateValue}
      hint="Sets the default schedule for generated reports."
      label="Report cadence"
      items={[
        { value: "daily", label: "Daily" },
        { value: "weekly", label: "Weekly" },
        { value: "monthly", label: "Monthly" },
      ]}
    />
  );
}
