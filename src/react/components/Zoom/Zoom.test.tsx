import { readFileSync } from "node:fs";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Zoom } from "../../index";

describe("Zoom", () => {
  it("shows zoom in above zoom out and sends independent requests", () => {
    const onZoomIn = vi.fn();
    const onZoomOut = vi.fn();

    render(<Zoom onZoomIn={onZoomIn} onZoomOut={onZoomOut} />);

    const group = screen.getByRole("group", { name: "Zoom controls" });
    const [zoomIn, zoomOut] = within(group).getAllByRole("button");
    expect(group.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(zoomIn.getAttribute("aria-label")).toBe("Zoom in");
    expect(zoomOut.getAttribute("aria-label")).toBe("Zoom out");
    expect(zoomIn.nextElementSibling).toBe(zoomOut);
    expect(screen.queryByRole("slider")).toBeNull();

    fireEvent.click(zoomIn);
    fireEvent.click(zoomOut);
    expect(onZoomIn).toHaveBeenCalledOnce();
    expect(onZoomOut).toHaveBeenCalledOnce();
  });

  it("rounds only the outside corners when the buttons touch", () => {
    const style = document.createElement("style");
    style.textContent =
      readFileSync("src/core/styles/internal.css", "utf8") +
      readFileSync("src/react/components/ButtonGroup/ButtonGroup.css", "utf8") +
      readFileSync("src/react/components/Zoom/Zoom.css", "utf8");
    document.head.append(style);

    try {
      const { rerender } = render(<Zoom />);
      const group = screen.getByRole("group", { name: "Zoom controls" });
      const [zoomIn, zoomOut] = within(group).getAllByRole("button");
      const top = getComputedStyle(zoomIn);
      const bottom = getComputedStyle(zoomOut);

      expect(getComputedStyle(group).flexDirection).toBe("column");
      expect(top.getPropertyValue("border-end-start-radius")).toBe("0");
      expect(top.getPropertyValue("border-end-end-radius")).toBe("0");
      expect(bottom.getPropertyValue("border-start-start-radius")).toBe("0");
      expect(bottom.getPropertyValue("border-start-end-radius")).toBe("0");
      expect(top.borderRadius).toBe("var(--dn-radius-sm)");
      expect(bottom.borderRadius).toBe("var(--dn-radius-sm)");

      rerender(<Zoom slider />);
      for (const button of within(group).getAllByRole("button")) {
        const separated = getComputedStyle(button);
        expect(separated.borderRadius).toBe("var(--dn-radius-sm)");
        expect(separated.getPropertyValue("border-end-start-radius")).toBe("");
        expect(separated.getPropertyValue("border-start-end-radius")).toBe("");
      }
    } finally {
      style.remove();
    }
  });

  it("independently disables the controls at each limit", () => {
    const onZoomIn = vi.fn();
    const onZoomOut = vi.fn();
    const { rerender } = render(
      <Zoom
        zoomInDisabled
        onZoomIn={onZoomIn}
        onZoomOut={onZoomOut}
        zoomOutLabel="Zoom out of floor plan"
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Zoom out of floor plan" }),
    );
    expect(onZoomIn).not.toHaveBeenCalled();
    expect(onZoomOut).toHaveBeenCalledOnce();

    rerender(
      <Zoom zoomOutDisabled onZoomIn={onZoomIn} onZoomOut={onZoomOut} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    fireEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    expect(onZoomIn).toHaveBeenCalledOnce();
    expect(onZoomOut).toHaveBeenCalledOnce();
  });

  it("puts the labeled, configured vertical slider between the buttons", () => {
    render(<Zoom slider sliderProps={{ min: 10, max: 50, value: 30 }} />);

    const zoomIn = screen.getByRole("button", { name: "Zoom in" });
    const zoomOut = screen.getByRole("button", { name: "Zoom out" });
    const slider = screen.getByRole("slider", { name: "Zoom" });
    const sliderRoot = zoomIn.nextElementSibling;

    expect(slider.getAttribute("aria-orientation")).toBe("vertical");
    expect(slider.getAttribute("aria-valuenow")).toBe("30");
    expect(sliderRoot?.contains(slider)).toBe(true);
    expect(sliderRoot?.nextElementSibling).toBe(zoomOut);
    expect(
      sliderRoot?.querySelector(".dn-base-ui-slider-indicator"),
    ).toBeNull();
  });

  it("orders horizontal controls from zoom out to zoom in around a horizontal slider", () => {
    const onZoomOut = vi.fn();
    render(
      <Zoom
        orientation="horizontal"
        slider
        sliderProps={{ value: 75, "aria-label": "Timeline zoom" }}
        onZoomOut={onZoomOut}
        zoomInDisabled
      />,
    );

    const group = screen.getByRole("group", { name: "Zoom controls" });
    const [zoomOut, zoomIn] = within(group).getAllByRole("button");
    const thumb = within(group).getByRole("slider", { name: "Timeline zoom" });
    expect(group.getAttribute("data-dn-orientation")).toBe("horizontal");
    expect(zoomOut.getAttribute("aria-label")).toBe("Zoom out");
    expect(zoomOut.nextElementSibling?.contains(thumb)).toBe(true);
    expect(zoomOut.nextElementSibling?.nextElementSibling).toBe(zoomIn);
    expect(thumb.getAttribute("aria-orientation")).toBe("horizontal");
    expect(zoomIn.hasAttribute("disabled")).toBe(true);
    fireEvent.click(zoomOut);
    expect(onZoomOut).toHaveBeenCalledOnce();
  });

  it("keeps its slider fill hidden when slider props request it", () => {
    const sliderProps = { value: 50, showFill: true };
    const { container } = render(<Zoom slider sliderProps={sliderProps} />);

    expect(screen.getByRole("slider", { name: "Zoom" })).toBeTruthy();
    expect(container.querySelector(".dn-base-ui-slider-indicator")).toBeNull();
  });
});
