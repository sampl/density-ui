import { Canvas, CanvasOverlay, Label } from "density-ui/react";

export default function CanvasOverlayPositionExample() {
  return (
    <Canvas
      style={{ background: "var(--dn-color-depth-3)", blockSize: 224 }}
      overlays={
        <>
          <CanvasOverlay position="top-left" padding>
            <Label>Top left</Label>
          </CanvasOverlay>
          <CanvasOverlay position="top" padding>
            <Label>Top</Label>
          </CanvasOverlay>
          <CanvasOverlay position="top-right" padding>
            <Label>Top right</Label>
          </CanvasOverlay>
          <CanvasOverlay position="left" padding>
            <Label>Left</Label>
          </CanvasOverlay>
          <CanvasOverlay position="center" padding>
            <Label>Center</Label>
          </CanvasOverlay>
          <CanvasOverlay position="right" padding>
            <Label>Right</Label>
          </CanvasOverlay>
          <CanvasOverlay position="bottom-left" padding>
            <Label>Bottom left</Label>
          </CanvasOverlay>
          <CanvasOverlay position="bottom" padding>
            <Label>Bottom</Label>
          </CanvasOverlay>
          <CanvasOverlay position="bottom-right" padding>
            <Label>Bottom right</Label>
          </CanvasOverlay>
        </>
      }
    />
  );
}
