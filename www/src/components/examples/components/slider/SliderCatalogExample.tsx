import { Slider } from "density-ui/react";

export default function SliderCatalogExample() {
  return (
    <div style={{ width: "10rem", maxWidth: "100%" }}>
      <Slider defaultValue={65} aria-label="Zoom" />
    </div>
  );
}
