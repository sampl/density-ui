import { Canvas, CanvasOverlay, Text } from "density-ui/react";

export default function CanvasOverlaySurfaceExample() {
  return (
    <Canvas
      style={{ blockSize: 176 }}
      overlays={
        <>
          <CanvasOverlay position="top" surface="solid" padding>
            <Text>Solid</Text>
          </CanvasOverlay>
          <CanvasOverlay position="center" surface="translucent" padding>
            <Text>Translucent</Text>
          </CanvasOverlay>
          <CanvasOverlay position="bottom" surface="transparent" padding>
            <Text>Transparent</Text>
          </CanvasOverlay>
        </>
      }
    />
  );
}
