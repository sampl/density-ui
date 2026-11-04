import { useId, useState } from "react";
import {
  Button,
  Canvas,
  CanvasOverlay,
  Label,
  Select,
  View,
} from "density-ui/react";

const layers = [
  { value: "streets", label: "Streets" },
  { value: "transit", label: "Transit" },
];

export default function CanvasOverlayCompositionExample() {
  const [layer, setLayer] = useState("streets");
  const labelId = useId();

  return (
    <Canvas
      style={{ background: "var(--dn-color-depth-3)", blockSize: 176 }}
      overlays={
        <CanvasOverlay position="top-right" padding>
          <View padding={false}>
            <Label id={labelId}>Layers</Label>
            <View align="center" orientation="horizontal" padding={false}>
              <Select
                aria-labelledby={labelId}
                items={layers}
                value={layer}
                onValueChange={(next) => {
                  if (typeof next === "string") setLayer(next);
                }}
              />
              <Button
                emphasis="ghost-primary"
                onClick={() => setLayer("streets")}
              >
                Reset
              </Button>
            </View>
          </View>
        </CanvasOverlay>
      }
    />
  );
}
