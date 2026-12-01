import { Button, ButtonGroup, Canvas, CanvasOverlay } from "density-ui/react";

export default function CanvasOverlayPaddingExample() {
  return (
    <Canvas
      style={{ background: "var(--dn-color-depth--1)", blockSize: 176 }}
      overlays={
        <>
          <CanvasOverlay position="top-left" padding="none">
            <ButtonGroup>
              <Button appearance="ghost" emphasis="primary">
                None
              </Button>
              <Button appearance="ghost" emphasis="primary">
                Pan
              </Button>
            </ButtonGroup>
          </CanvasOverlay>
          <CanvasOverlay position="top-right" padding="sm">
            <ButtonGroup>
              <Button appearance="ghost" emphasis="primary">
                Small
              </Button>
              <Button appearance="ghost" emphasis="primary">
                Pan
              </Button>
            </ButtonGroup>
          </CanvasOverlay>
          <CanvasOverlay position="bottom-left" padding="md">
            <ButtonGroup>
              <Button appearance="ghost" emphasis="primary">
                Medium
              </Button>
              <Button appearance="ghost" emphasis="primary">
                Pan
              </Button>
            </ButtonGroup>
          </CanvasOverlay>
          <CanvasOverlay position="bottom-right" padding="lg">
            <ButtonGroup>
              <Button appearance="ghost" emphasis="primary">
                Large
              </Button>
              <Button appearance="ghost" emphasis="primary">
                Pan
              </Button>
            </ButtonGroup>
          </CanvasOverlay>
        </>
      }
    />
  );
}
