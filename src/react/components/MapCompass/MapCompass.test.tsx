import { createEvent, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MapCompass } from "./MapCompass";

function movePointer(
  element: HTMLElement,
  type: "pointerDown" | "pointerMove" | "pointerCancel",
  clientX: number,
  clientY: number,
  pointerId = 1,
) {
  const event = createEvent[type](element, { button: 0, clientX, clientY });
  Object.defineProperty(event, "pointerId", { value: pointerId });
  fireEvent(element, event);
}

describe("MapCompass", () => {
  it("announces its heading as a read-only image without a rotate handler", () => {
    render(<MapCompass angle={-90} label="Wind direction" />);

    expect(
      screen.getByRole("img", { name: "Wind direction, 270°" }),
    ).toBeTruthy();
    expect(screen.queryByRole("slider")).toBeNull();
  });

  it("requests keyboard changes and renders the controlled angle", () => {
    const onRotate = vi.fn();
    const { rerender } = render(<MapCompass angle={90} onRotate={onRotate} />);
    const compass = screen.getByRole("slider", { name: "Compass" });

    fireEvent.keyDown(compass, { key: "ArrowRight" });
    fireEvent.keyDown(compass, { key: "PageUp" });
    fireEvent.keyDown(compass, { key: "Home" });
    expect(onRotate.mock.calls).toEqual([[91], [105], [0]]);
    expect(compass.getAttribute("aria-valuenow")).toBe("90");

    rerender(<MapCompass angle={359} onRotate={onRotate} />);
    fireEvent.keyDown(compass, { key: "ArrowUp" });
    expect(onRotate).toHaveBeenCalledTimes(3);
    expect(compass.getAttribute("aria-valuenow")).toBe("359");
  });

  it("renders a fractional heading while exposing whole degrees to the keyboard and screen readers", () => {
    const onRotate = vi.fn();
    render(<MapCompass angle={359.75} onRotate={onRotate} />);
    const compass = screen.getByRole("slider");

    expect(compass.querySelector("svg g")?.getAttribute("transform")).toBe(
      "rotate(359.75 24 24)",
    );
    expect(compass.getAttribute("aria-valuenow")).toBe("0");
    expect(compass.getAttribute("aria-valuetext")).toBe("0°");

    fireEvent.keyDown(compass, { key: "ArrowRight" });
    expect(onRotate).toHaveBeenCalledWith(1);
  });

  it("rotates from the starting heading and ends the drag when cancelled", () => {
    const onRotate = vi.fn();
    render(<MapCompass angle={315} onRotate={onRotate} />);
    const compass = screen.getByRole("slider");
    compass.getBoundingClientRect = () => new DOMRect(10, 20, 40, 40);

    movePointer(compass, "pointerDown", 30, 20);
    movePointer(compass, "pointerMove", 50, 40, 2);
    expect(onRotate).not.toHaveBeenCalled();

    movePointer(compass, "pointerMove", 50, 40);
    movePointer(compass, "pointerMove", 30, 60);
    movePointer(compass, "pointerCancel", 30, 60);
    movePointer(compass, "pointerMove", 10, 40);
    expect(onRotate.mock.calls).toEqual([[45], [135]]);
  });

  it("waits for a direction when a drag starts at the center", () => {
    const onRotate = vi.fn();
    render(<MapCompass angle={45} onRotate={onRotate} />);
    const compass = screen.getByRole("slider");
    compass.getBoundingClientRect = () => new DOMRect(10, 20, 40, 40);

    movePointer(compass, "pointerDown", 30, 40);
    movePointer(compass, "pointerMove", 50, 40);
    expect(onRotate).not.toHaveBeenCalled();

    movePointer(compass, "pointerMove", 30, 60);
    expect(onRotate.mock.calls).toEqual([[135]]);
  });
});
