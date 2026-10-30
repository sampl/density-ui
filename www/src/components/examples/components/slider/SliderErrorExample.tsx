import { useState } from "react";
import { Slider } from "density-ui/react";

export default function SliderErrorExample() {
  const [zoom, setZoom] = useState(90);
  const updateZoom = (value: number | readonly number[]) => {
    setZoom(Array.isArray(value) ? value[0] : value);
  };

  return (
    <Slider
      errorMessage="Set the zoom between 25% and 75%."
      hint="Changes preview scale."
      label="Zoom"
      onValueChange={updateZoom}
      value={zoom}
    />
  );
}
