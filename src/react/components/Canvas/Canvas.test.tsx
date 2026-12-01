import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CanvasOverlay } from "../CanvasOverlay/CanvasOverlay";
import { Canvas } from "./Canvas";

describe("Canvas", () => {
  it("keeps viewport controls in a separate layer from the scene", () => {
    render(
      <Canvas
        role="region"
        aria-label="Workspace"
        background="grid"
        className="workspace"
        overlays={
          <CanvasOverlay>
            <button type="button">Fit to view</button>
          </CanvasOverlay>
        }
      >
        <svg role="img" aria-label="Drawing" />
      </Canvas>,
    );

    const canvas = screen.getByRole("region", { name: "Workspace" });
    const drawing = within(canvas).getByRole("img", { name: "Drawing" });
    const button = within(canvas).getByRole("button", { name: "Fit to view" });

    expect(canvas.classList.contains("workspace")).toBe(true);
    expect(drawing.previousElementSibling?.getAttribute("aria-hidden")).toBe(
      "true",
    );
    expect(drawing.parentElement?.nextElementSibling).toBe(
      button.parentElement?.parentElement?.parentElement,
    );
  });

  it("defaults to depth -1 with dots and allows a plain surface", () => {
    const { rerender } = render(
      <Canvas role="region" aria-label="Workspace">
        Drawing
      </Canvas>,
    );

    const canvas = screen.getByRole("region", { name: "Workspace" });
    const scene = screen.getByText("Drawing");
    expect(canvas.getAttribute("data-dn-depth")).toBe("-1");
    expect(canvas.querySelector("pattern circle")).toBeTruthy();
    expect(scene.nextElementSibling).toBeNull();

    rerender(
      <Canvas role="region" aria-label="Workspace" background={null}>
        Drawing
      </Canvas>,
    );
    expect(canvas.querySelector("pattern")).toBeNull();
  });

  it("groups overlays at the same anchor and keeps each overlay's surface and padding", () => {
    render(
      <Canvas
        overlays={
          <>
            <CanvasOverlay position="bottom-right" padding="lg">
              Orbit
            </CanvasOverlay>
            <CanvasOverlay position="bottom">Scale</CanvasOverlay>
            <CanvasOverlay position="bottom-right" surface="transparent">
              Compass
            </CanvasOverlay>
          </>
        }
      />,
    );

    const orbit = screen.getByText("Orbit");
    const compass = screen.getByText("Compass");
    const scale = screen.getByText("Scale");
    const stack = orbit.parentElement;

    expect(stack?.getAttribute("data-position")).toBe("bottom-right");
    expect(stack?.children).toHaveLength(2);
    expect(stack?.firstElementChild).toBe(orbit);
    expect(stack?.lastElementChild).toBe(compass);
    expect(scale.parentElement?.parentElement).toBe(stack?.parentElement);
    expect(orbit.getAttribute("data-dn-padding")).toBe("lg");
    expect(compass.getAttribute("data-surface")).toBe("transparent");
  });

  it("groups an overlay with omitted position with explicit top-left overlays", () => {
    render(
      <Canvas
        overlays={[
          <CanvasOverlay key="zoom">Zoom</CanvasOverlay>,
          <CanvasOverlay key="search" position="top-left">
            Search
          </CanvasOverlay>,
        ]}
      />,
    );

    const stack = screen.getByText("Zoom").parentElement;
    expect(stack?.getAttribute("data-position")).toBe("top-left");
    expect(stack?.lastElementChild).toBe(screen.getByText("Search"));
  });

  it("keeps an existing overlay mounted when a peer joins or leaves its position", () => {
    const renderCanvas = (showPeer: boolean) => (
      <Canvas
        overlays={
          <>
            <CanvasOverlay position="top-right">
              <button type="button">Zoom</button>
            </CanvasOverlay>
            {showPeer && (
              <CanvasOverlay position="top-right">Scale</CanvasOverlay>
            )}
          </>
        }
      />
    );
    const { rerender } = render(renderCanvas(false));
    const zoom = screen.getByRole("button", { name: "Zoom" });

    rerender(renderCanvas(true));
    expect(screen.getByRole("button", { name: "Zoom" })).toBe(zoom);
    expect(screen.getByText("Scale")).toBeTruthy();

    rerender(renderCanvas(false));
    expect(screen.getByRole("button", { name: "Zoom" })).toBe(zoom);
    expect(screen.queryByText("Scale")).toBeNull();
  });

  it("uses the requested depth and keeps pattern references local to each Canvas", () => {
    render(
      <>
        <Canvas role="region" aria-label="Dots" background="dots" depth={2} />
        <Canvas role="region" aria-label="Grid" background="grid" />
      </>,
    );

    const dots = screen.getByRole("region", { name: "Dots" });
    const grid = screen.getByRole("region", { name: "Grid" });
    const dotsPattern = dots.querySelector("pattern");
    const gridPattern = grid.querySelector("pattern");

    expect(dots.getAttribute("data-dn-depth")).toBe("2");
    expect(dotsPattern?.querySelector("circle")).toBeTruthy();
    expect(gridPattern?.querySelector("path")).toBeTruthy();
    expect(dotsPattern?.id).not.toBe(gridPattern?.id);
    expect(dots.querySelector("rect")?.getAttribute("fill")).toBe(
      `url(#${dotsPattern?.id})`,
    );
    expect(grid.querySelector("rect")?.getAttribute("fill")).toBe(
      `url(#${gridPattern?.id})`,
    );
  });
});
