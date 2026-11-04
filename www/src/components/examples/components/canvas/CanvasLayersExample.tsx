import { Button, Canvas, CanvasOverlay } from "density-ui/react";

const anchors = [
  ["top-left", "Upper left"],
  ["top", "Upper center"],
  ["top-right", "Upper right"],
  ["left", "Left"],
  ["center", "Center"],
  ["right", "Right"],
  ["bottom-left", "Lower left"],
  ["bottom", "Lower center"],
  ["bottom-right", "Lower right"],
] as const;

export default function CanvasLayersExample() {
  return (
    <Canvas
      background="grid"
      style={{ blockSize: 192 }}
      overlays={anchors.map(([position, label]) => (
        <CanvasOverlay key={position} position={position} surface="transparent">
          <Button size="xs">{label}</Button>
        </CanvasOverlay>
      ))}
    />
  );
}
