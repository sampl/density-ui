import { useState } from "react";
import { Checkbox } from "density-base-ui";

export default function CheckboxLabelExample() {
  const [checked, setChecked] = useState(false);

  return (
    <Checkbox
      checked={checked}
      onCheckedChange={setChecked}
      label="Field label"
    >
      Control label
    </Checkbox>
  );
}
