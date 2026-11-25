import { useState } from "react";
import { ColorPicker } from "density-ui/react";

export default function ColorPickerExample() {
  const [value, setValue] = useState("#336699");
  return (
    <ColorPicker
      label="Brand color"
      hint="Click the swatch or enter a hex color."
      name="color-picker"
      value={value}
      onValueChange={setValue}
    />
  );
}
