import { useState } from "react";
import { Separator, Textarea, View } from "density-ui/react";

export default function TextareaFieldOrientationExample() {
  const [verticalValue, setVerticalValue] = useState("");
  const [horizontalValue, setHorizontalValue] = useState("");

  return (
    <View padding="md" gap="lg">
      <Textarea
        value={verticalValue}
        onChange={(event) => {
          setVerticalValue(event.target.value);
        }}
        fieldOrientation="vertical"
        label="Vertical"
      />
      <Separator />
      <Textarea
        value={horizontalValue}
        onChange={(event) => {
          setHorizontalValue(event.target.value);
        }}
        fieldOrientation="horizontal"
        label="Horizontal"
      />
    </View>
  );
}
