import { Canvas, CanvasOverlay, Text } from "density-ui/react";

export default function CanvasOverlayPositionExample() {
  return (
    <Canvas
      style={{ background: "var(--dn-color-depth--1)", blockSize: 224 }}
      overlays={
        <>
          <CanvasOverlay position="top-left" padding>
            <Text>Top left</Text>
          </CanvasOverlay>
          <CanvasOverlay position="top" padding>
            <Text>Top</Text>
          </CanvasOverlay>
          <CanvasOverlay position="top-right" padding>
            <Text>Top right</Text>
          </CanvasOverlay>
          <CanvasOverlay position="left" padding>
            <Text>Left</Text>
          </CanvasOverlay>
          <CanvasOverlay position="center" padding>
            <Text>Center</Text>
          </CanvasOverlay>
          <CanvasOverlay position="right" padding>
            <Text>Right</Text>
          </CanvasOverlay>
          <CanvasOverlay position="bottom-left" padding>
            <Text>Bottom left</Text>
          </CanvasOverlay>
          <CanvasOverlay position="bottom" padding>
            <Text>Bottom</Text>
          </CanvasOverlay>
          <CanvasOverlay position="bottom-right" padding>
            <Text>Bottom right</Text>
          </CanvasOverlay>
        </>
      }
    />
  );
}
