import { useState } from "react";
import { Slider } from "density-ui/react";
export default function SliderValueLabelExample() {
  const [opacity, setOpacity] = useState(72);
  const updateOpacity = (value: number | readonly number[]) => {
    setOpacity(Array.isArray(value) ? value[0] : value);
  };

  return (
    <Slider
      aria-label="Opacity"
      onValueChange={updateOpacity}
      showValue
      value={opacity}
      valueLabel={`${opacity}%`}
    />
  );
}
