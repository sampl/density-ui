import { useState } from "react";
import { Select } from "density-ui/react";
export default function SelectIconExample() {
  const [value, setValue] = useState("weekly");
  const updateValue = (nextValue: unknown) => {
    if (typeof nextValue === "string") {
      setValue(nextValue);
    }
  };

  return (
    <Select
      icon="↓"
      items={[
        { value: "daily", label: "Daily" },
        { value: "weekly", label: "Weekly" },
      ]}
      onValueChange={updateValue}
      value={value}
    />
  );
}
