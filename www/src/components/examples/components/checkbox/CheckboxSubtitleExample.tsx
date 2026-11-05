import { useState } from "react";
import { Checkbox } from "density-ui/react";

export default function CheckboxSubtitleExample() {
  const [checked, setChecked] = useState(true);

  return (
    <Checkbox
      checked={checked}
      onCheckedChange={setChecked}
      subtitle="Receive a summary of activity in your workspace."
    >
      Weekly updates
    </Checkbox>
  );
}
