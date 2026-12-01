import { Canvas, CanvasOverlay, Text } from "density-ui/react";

export default function CanvasOverlayPositionExample() {
  return (
    <Canvas
      style={{ background: "var(--dn-color-depth--1)", blockSize: 224 }}
      overlays={
        <>
          <CanvasOverlay position="top-left" padding="md">
            <Text>Top left</Text>
          </CanvasOverlay>
          <CanvasOverlay position="top" padding="md">
            <Text>Top</Text>
          </CanvasOverlay>
          <CanvasOverlay position="top-right" padding="md">
            <Text>Top right</Text>
          </CanvasOverlay>
          <CanvasOverlay position="left" padding="md">
            <Text>Left</Text>
          </CanvasOverlay>
          <CanvasOverlay position="center" padding="md">
            <Text>Center</Text>
          </CanvasOverlay>
          <CanvasOverlay position="right" padding="md">
            <Text>Right</Text>
          </CanvasOverlay>
          <CanvasOverlay position="bottom-left" padding="md">
            <Text>Bottom left</Text>
          </CanvasOverlay>
          <CanvasOverlay position="bottom" padding="md">
            <Text>Bottom</Text>
          </CanvasOverlay>
          <CanvasOverlay position="bottom-right" padding="md">
            <Text>Bottom right</Text>
          </CanvasOverlay>
        </>
      }
    />
  );
}
