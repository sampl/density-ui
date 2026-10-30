import { useState } from "react";
import { Slider } from "density-ui/react";
export default function SliderFieldExample() {
  const [zoom, setZoom] = useState(65);
  const updateZoom = (value: number | readonly number[]) => {
    setZoom(Array.isArray(value) ? value[0] : value);
  };

  return (
    <Slider
      label="Zoom"
      hint="Changes preview scale."
      onValueChange={updateZoom}
      value={zoom}
    />
  );
}
