import { useState, type ComponentProps } from "react";
import { Slider, View } from "density-ui/react";

function SizeSlider({ size }: { size: ComponentProps<typeof Slider>["size"] }) {
  const [value, setValue] = useState(50);
  const updateValue = (nextValue: number | readonly number[]) => {
    setValue(Array.isArray(nextValue) ? nextValue[0] : nextValue);
  };

  return (
    <Slider
      aria-label={size}
      onValueChange={updateValue}
      size={size}
      value={value}
    />
  );
}

export default function SliderSizeExample() {
  return (
    <View padding="md">
      <SizeSlider size="2xs" />
      <SizeSlider size="xs" />
      <SizeSlider size="sm" />
      <SizeSlider size="md" />
      <SizeSlider size="lg" />
      <SizeSlider size="xl" />
      <SizeSlider size="2xl" />
      <SizeSlider size="3xl" />
    </View>
  );
}
