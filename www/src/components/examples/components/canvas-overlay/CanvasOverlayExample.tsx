import { Canvas, CanvasOverlay, Skeleton } from "density-ui/react";

export default function CanvasOverlayExample() {
  return (
    <Canvas
      style={{
        background: "var(--dn-color-depth--1)",
        blockSize: 128,
        maxInlineSize: 240,
      }}
      overlays={
        <CanvasOverlay position="top-left" padding="md">
          <Skeleton style={{ width: 72 }} />
        </CanvasOverlay>
      }
    />
  );
}
