import { Button, Canvas, CanvasOverlay, Select } from "density-ui/react";
import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";

const layers = [
  { value: "base", label: "Base layer" },
  { value: "annotations", label: "Annotations" },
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
          <CanvasOverlay
            position="bottom-right"
            role="group"
            aria-label="Zoom controls"
          >
            <Button square emphasis="ghost-primary" aria-label="Zoom in">
              <Plus aria-hidden="true" size={16} />
            </Button>
            <Button square emphasis="ghost-primary" aria-label="Zoom out">
              <Minus aria-hidden="true" size={16} />
            </Button>
          </CanvasOverlay>
        </>
      }
    />
  );
}
