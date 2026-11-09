import { Button, ButtonGroup, Canvas, CanvasOverlay } from "density-ui/react";

export default function CanvasOverlayPaddingExample() {
  return (
    <Canvas
      style={{ background: "var(--dn-color-depth--1)", blockSize: 176 }}
      overlays={
        <>
          <CanvasOverlay position="top-left" padding>
            <ButtonGroup>
              <Button emphasis="ghost-primary">Select</Button>
              <Button emphasis="ghost-primary">Pan</Button>
            </ButtonGroup>
          </CanvasOverlay>
          <CanvasOverlay position="bottom-left" padding={false}>
            <ButtonGroup>
              <Button emphasis="ghost-primary">Select</Button>
              <Button emphasis="ghost-primary">Pan</Button>
            </ButtonGroup>
          </CanvasOverlay>
        </>
      }
    />
  );
}
