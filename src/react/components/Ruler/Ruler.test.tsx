import { createEvent, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { densityDepths } from "../../../core/index";
import { Ruler } from "./Ruler";

function pointer(
  element: HTMLElement,
  type: "pointerMove",
  x: number,
  y: number,
) {
  const event = createEvent[type](element, {
    button: 0,
    clientX: x,
    clientY: y,
  });
  fireEvent(element, event);
}

describe("Ruler", () => {
  it.each(densityDepths)(
    "paints an explicit depth %s through the shared surface attribute",
    (depth) => {
      render(<Ruler length={200} unitsPerPixel={1} depth={depth} />);
      expect(screen.getByRole("group").getAttribute("data-dn-depth")).toBe(
        String(depth),
      );
    },
  );

  it("leaves its surface transparent when depth is omitted", () => {
    render(
      <div data-dn-depth="-1">
        <Ruler length={200} unitsPerPixel={1} />
      </div>,
    );
    expect(screen.getByRole("group").hasAttribute("data-dn-depth")).toBe(false);
  });

  it("renders deterministic major and minor ticks across a negative origin", () => {
    const { container } = render(
      <Ruler length={250} unitsPerPixel={1} start={-50} unit="px" />,
    );
    const ticks = container.querySelectorAll("[data-ruler-tick]");
    expect(ticks.length).toBeGreaterThan(5);
    expect(screen.getByText("0px")).toBeTruthy();
    expect(
      container
        .querySelector('[data-ruler-tick="major"][data-value="0"]')
        ?.getAttribute("x1"),
    ).toBe("50");
    expect(
      renderToString(<Ruler length={100} unitsPerPixel={0.01} />),
    ).toContain("0.2");
  });

  it("supports vertical geometry, custom labels, and scale changes", () => {
    const { container, rerender } = render(
      <Ruler
        length={200}
        unitsPerPixel={1}
        orientation="vertical"
        formatValue={(value) => `${value} cm`}
      />,
    );
    expect(
      container.querySelector('[data-value="100"]')?.getAttribute("y1"),
    ).toBe("100");
    expect(screen.getByText("100 cm")).toBeTruthy();
    rerender(<Ruler length={200} unitsPerPixel={2} />);
    expect(
      container.querySelector('[data-value="200"]')?.getAttribute("x1"),
    ).toBe("100");
  });

  it("keeps fractional endpoint ticks on the grid across a negative origin", () => {
    const { container } = render(
      <Ruler
        length={60}
        unitsPerPixel={0.01}
        start={-0.3}
        majorStep={0.2}
        minorDivisions={2}
      />,
    );
    expect(
      Array.from(
        container.querySelectorAll("line"),
        (line) => line.dataset.value,
      ),
    ).toEqual(["-0.3", "-0.2", "-0.1", "0", "0.1", "0.2", "0.3"]);
    expect(
      Array.from(
        container.querySelectorAll("text"),
        (text) => text.textContent,
      ),
    ).toEqual(["-0.2", "0", "0.2"]);
  });

  it("defaults to five divisions and caps dense rulers at 2,000 ticks", () => {
    const { container, rerender } = render(
      <Ruler length={100} unitsPerPixel={1} majorStep={10} />,
    );
    expect(container.querySelectorAll("line")).toHaveLength(51);
    rerender(<Ruler length={100} unitsPerPixel={1} minorDivisions={2500} />);
    expect(container.querySelectorAll("line")).toHaveLength(2000);
  });

  it("renders nothing for invalid intervals or division counts", () => {
    for (const spacing of [0, -1, Infinity, NaN]) {
      expect(
        renderToString(
          <Ruler length={100} unitsPerPixel={1} majorStep={spacing} />,
        ),
      ).toBe("");
      expect(
        renderToString(
          <Ruler length={100} unitsPerPixel={1} minorDivisions={spacing} />,
        ),
      ).toBe("");
    }
    expect(
      renderToString(
        <Ruler length={100} unitsPerPixel={1} minorDivisions={1.5} />,
      ),
    ).toBe("");
  });

  it("renders nothing for invalid geometry", () => {
    for (const scale of [0, -1, Infinity, NaN]) {
      expect(renderToString(<Ruler length={200} unitsPerPixel={scale} />)).toBe(
        "",
      );
    }
    expect(renderToString(<Ruler length={0} unitsPerPixel={1} />)).toBe("");
    expect(
      renderToString(<Ruler length={100} unitsPerPixel={1} start={Infinity} />),
    ).toBe("");
  });

  it("reports document cursor coordinates without changing the controlled cursor", () => {
    const onCursorChange = vi.fn();
    const { container } = render(
      <Ruler
        length={200}
        unitsPerPixel={2}
        start={-10}
        cursor={20}
        onCursorChange={onCursorChange}
      />,
    );
    const ruler = screen.getByRole("group");
    ruler.getBoundingClientRect = () => new DOMRect(10, 20, 200, 24);
    pointer(ruler, "pointerMove", 40, 30);
    fireEvent.pointerLeave(ruler);
    expect(onCursorChange.mock.calls).toEqual([[50], [null]]);
    expect(
      container
        .querySelector(".dn-base-ui-ruler-cursor")
        ?.getAttribute("style"),
    ).toContain("left: 15px");
  });

  it("reports vertical cursor coordinates and keeps the ruler out of the tab order", () => {
    const onCursorChange = vi.fn();
    const { container } = render(
      <Ruler
        length={200}
        unitsPerPixel={0.5}
        start={-20}
        orientation="vertical"
        cursor={30}
        onCursorChange={onCursorChange}
      />,
    );
    const ruler = screen.getByRole("group");
    ruler.getBoundingClientRect = () => new DOMRect(10, 20, 24, 200);
    pointer(ruler, "pointerMove", 20, 60);
    expect(onCursorChange).toHaveBeenCalledWith(0);
    expect(
      container
        .querySelector(".dn-base-ui-ruler-cursor")
        ?.getAttribute("style"),
    ).toContain("top: 100px");
    expect(ruler.hasAttribute("tabindex")).toBe(false);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
