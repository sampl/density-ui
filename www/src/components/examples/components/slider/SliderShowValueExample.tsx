import { useState } from "react";
import { Slider, View } from "density-ui/react";
export default function SliderShowValueExample() {
  const [hiddenValue, setHiddenValue] = useState(40);
  const [visibleValue, setVisibleValue] = useState(60);
  const updateHiddenValue = (value: number | readonly number[]) => {
    setHiddenValue(Array.isArray(value) ? value[0] : value);
  };
  const updateVisibleValue = (value: number | readonly number[]) => {
    setVisibleValue(Array.isArray(value) ? value[0] : value);
  };

  return (
    <View padding="md">
      <Slider
        aria-label="Hidden value"
        onValueChange={updateHiddenValue}
        showValue={false}
        value={hiddenValue}
      />
      <Slider
        aria-label="Visible value"
        onValueChange={updateVisibleValue}
        showValue
        value={visibleValue}
      />
    </View>
  );
}
