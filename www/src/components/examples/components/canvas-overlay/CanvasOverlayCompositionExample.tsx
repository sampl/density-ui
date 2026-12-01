import { useId, useState } from "react";
import {
  Button,
  Canvas,
  CanvasOverlay,
  Text,
  Select,
  View,
} from "density-ui/react";

const layers = [
  { value: "streets", title: "Streets" },
  { value: "transit", title: "Transit" },
];

export default function CanvasOverlayCompositionExample() {
  const [layer, setLayer] = useState("streets");
  const labelId = useId();

  return (
    <Canvas
      style={{ background: "var(--dn-color-depth--1)", blockSize: 176 }}
      overlays={
        <CanvasOverlay position="top-right" padding="md">
          <View padding="none">
            <Text id={labelId}>Layers</Text>
            <View align="center" orientation="horizontal" padding="none">
              <Select
                aria-labelledby={labelId}
                items={layers}
                value={layer}
                onValueChange={(next) => {
                  if (typeof next === "string") setLayer(next);
                }}
              />
              <Button
                appearance="ghost"
                emphasis="primary"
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
