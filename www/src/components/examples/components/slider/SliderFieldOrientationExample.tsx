import { useState } from "react";
import { Slider, View } from "density-ui/react";
export default function SliderFieldOrientationExample() {
  const [verticalZoom, setVerticalZoom] = useState(40);
  const [horizontalZoom, setHorizontalZoom] = useState(60);
  const updateVerticalZoom = (value: number | readonly number[]) => {
    setVerticalZoom(Array.isArray(value) ? value[0] : value);
  };
  const updateHorizontalZoom = (value: number | readonly number[]) => {
    setHorizontalZoom(Array.isArray(value) ? value[0] : value);
  };

  return (
    <View padding="md">
      <Slider
        fieldOrientation="vertical"
        label="Vertical"
        onValueChange={updateVerticalZoom}
        value={verticalZoom}
      />
      <Slider
        fieldOrientation="horizontal"
        label="Horizontal"
        onValueChange={updateHorizontalZoom}
        value={horizontalZoom}
      />
    </View>
  );
}
