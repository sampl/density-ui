import { useState } from "react";
import { Checkbox, Separator, View } from "density-ui/react";

export default function CheckboxFieldOrientationExample() {
  const [verticalChecked, setVerticalChecked] = useState(false);
  const [horizontalChecked, setHorizontalChecked] = useState(false);

  return (
    <View align="start" gap="md" padding={false}>
      <Checkbox
        checked={verticalChecked}
        onCheckedChange={setVerticalChecked}
        label="Vertical field"
        hint="The label stacks above the control."
        fieldOrientation="vertical"
      >
        Control label
      </Checkbox>
      <Separator />
      <Checkbox
        checked={horizontalChecked}
        onCheckedChange={setHorizontalChecked}
        label="Horizontal field"
        hint="The label sits beside the control."
        fieldOrientation="horizontal"
      >
        Control label
      </Checkbox>
    </View>
  );
}
