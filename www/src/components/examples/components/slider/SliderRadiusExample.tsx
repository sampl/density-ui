import { useState, type ComponentProps } from "react";
import { Slider, View } from "density-ui/react";

function RadiusSlider({
  radius,
}: {
  radius: ComponentProps<typeof Slider>["radius"];
}) {
  const [value, setValue] = useState(50);
  const updateValue = (nextValue: number | readonly number[]) => {
    setValue(Array.isArray(nextValue) ? nextValue[0] : nextValue);
  };

  return (
    <Slider
      label={radius}
      radius={radius}
      value={value}
      onValueChange={updateValue}
    />
  );
}

export default function SliderRadiusExample() {
  return (
    <View padding="md">
      <RadiusSlider radius="none" />
      <RadiusSlider radius="2xs" />
      <RadiusSlider radius="xs" />
      <RadiusSlider radius="sm" />
      <RadiusSlider radius="md" />
      <RadiusSlider radius="lg" />
      <RadiusSlider radius="xl" />
      <RadiusSlider radius="2xl" />
      <RadiusSlider radius="3xl" />
      <RadiusSlider radius="full" />
    </View>
  );
}
