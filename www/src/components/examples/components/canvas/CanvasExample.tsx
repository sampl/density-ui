import { Canvas, CanvasOverlay, Select, Zoom } from "density-ui/react";
import { useId, useState } from "react";

const layers = [
  { value: "base", title: "Base layer" },
  { value: "annotations", title: "Annotations" },
];

export default function CanvasExample() {
  const layerLabelId = useId();
  const [layer, setLayer] = useState("base");

  function updateLayer(value: unknown) {
    if (typeof value === "string") setLayer(value);
  }

  return (
    <Canvas
      style={{ blockSize: 224, maxInlineSize: 560 }}
      overlays={
        <>
          <CanvasOverlay position="top-left" surface="transparent">
            <span id={layerLabelId} hidden>
              Canvas layer
            </span>
            <Select
              aria-labelledby={layerLabelId}
              items={layers}
              value={layer}
              onValueChange={updateLayer}
            />
          </CanvasOverlay>
          <CanvasOverlay position="bottom-right">
            <Zoom appearance="ghost" emphasis="primary" />
          </CanvasOverlay>
        </>
      }
    />
  );
}
