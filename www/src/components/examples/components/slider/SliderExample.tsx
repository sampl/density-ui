import { useState } from "react";
import { Slider } from "density-ui/react";

export default function SliderExample() {
  const [zoom, setZoom] = useState(65);
  const updateZoom = (value: number | readonly number[]) => {
    setZoom(Array.isArray(value) ? value[0] : value);
  };
  return <Slider value={zoom} onValueChange={updateZoom} aria-label="Zoom" />;
}
