import { Canvas, CanvasOverlay, Label } from "density-ui/react";

export default function CanvasOverlaySurfaceExample() {
  return (
    <Canvas
      style={{ blockSize: 176 }}
      overlays={
        <>
          <CanvasOverlay position="top" surface="solid" padding>
            <Label>Solid</Label>
          </CanvasOverlay>
          <CanvasOverlay position="center" surface="translucent" padding>
            <Label>Translucent</Label>
          </CanvasOverlay>
          <CanvasOverlay position="bottom" surface="transparent" padding>
            <Label>Transparent</Label>
          </CanvasOverlay>
        </>
      }
    />
  );
}
