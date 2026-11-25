import { useState } from "react";
import { DatePicker } from "density-ui/react";

export default function DatePickerExample() {
  const [value, setValue] = useState("2026-11-25");
  return (
    <DatePicker
      label="Delivery date"
      hint="Choose a date in November."
      name="date-picker"
      value={value}
      onValueChange={setValue}
      min="2026-11-01"
      max="2026-11-30"
    />
  );
}
