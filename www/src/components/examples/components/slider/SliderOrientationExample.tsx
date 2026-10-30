import { useState } from "react";
import { Slider, View } from "density-ui/react";

export default function SliderOrientationExample() {
  const [zoom, setZoom] = useState(40);

  const updateZoom = (value: number | readonly number[]) => {
    setZoom(Array.isArray(value) ? value[0] : value);
  };

  return (
    <View
      align="stretch"
      orientation="horizontal"
      padding={false}
      style={{ height: "12rem" }}
    >
      <Slider
        aria-label="Vertical zoom"
        onValueChange={updateZoom}
        orientation="vertical"
        value={zoom}
      />
    </View>
  );
}
