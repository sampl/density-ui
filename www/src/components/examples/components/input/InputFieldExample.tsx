import { useState } from "react";
import { Input, Separator, View } from "density-ui/react";

export default function InputFieldExample() {
  const [verticalValue, setVerticalValue] = useState("");
  const [horizontalValue, setHorizontalValue] = useState("");

  return (
    <View padding="md">
      <Input
        value={verticalValue}
        onChange={(event) => {
          setVerticalValue(event.target.value);
        }}
        fieldOrientation="vertical"
        hint="Shown below the control."
        label="Vertical field"
      />
      <Separator />
      <Input
        value={horizontalValue}
        onChange={(event) => {
          setHorizontalValue(event.target.value);
        }}
        fieldOrientation="horizontal"
        hint="Shown beside the control."
        label="Horizontal field"
      />
    </View>
  );
}
