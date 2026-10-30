import { useState } from "react";
import { Checkbox } from "density-ui/react";

export default function CheckboxHintExample() {
  const [checked, setChecked] = useState(false);

  return (
    <Checkbox
      checked={checked}
      onCheckedChange={setChecked}
      label="Field label"
      hint="A short field hint"
    >
      Control label
    </Checkbox>
  );
}
