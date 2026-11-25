import { useState } from "react";
import { TimePicker } from "density-ui/react";

export default function TimePickerExample() {
  const [value, setValue] = useState("09:30");
  return (
    <TimePicker
      label="Start time"
      hint="Choose a time between 09:00 and 17:00."
      name="time-picker"
      value={value}
      onValueChange={setValue}
      min="09:00"
      max="17:00"
      step={900}
    />
  );
}
