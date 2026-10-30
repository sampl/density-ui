import { useState } from "react";
import { Select, View } from "density-ui/react";
const items = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
];
export default function SelectFieldOrientationExample() {
  const [verticalValue, setVerticalValue] = useState("weekly");
  const [horizontalValue, setHorizontalValue] = useState("weekly");
  const updateVerticalValue = (nextValue: unknown) => {
    if (typeof nextValue === "string") {
      setVerticalValue(nextValue);
    }
  };
  const updateHorizontalValue = (nextValue: unknown) => {
    if (typeof nextValue === "string") {
      setHorizontalValue(nextValue);
    }
  };

  return (
    <View>
      <Select
        fieldOrientation="vertical"
        label="Vertical"
        items={items}
        onValueChange={updateVerticalValue}
        value={verticalValue}
      />
      <Select
        fieldOrientation="horizontal"
        label="Horizontal"
        items={items}
        onValueChange={updateHorizontalValue}
        value={horizontalValue}
      />
    </View>
  );
}
