import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MapScale } from "./MapScale";

describe("MapScale", () => {
  it("shows a round distance with the corresponding width and updates as the map zooms", () => {
    const { rerender } = render(<MapScale metersPerPixel={2} />);

    let scale = screen.getByRole("img", { name: "Map scale, 200 m" });
    expect(scale.textContent).toBe("200 m");
    expect(
      scale.querySelector<SVGSVGElement>(".dn-base-ui-map-scale-line")?.style
        .width,
    ).toBe("100px");

    rerender(<MapScale metersPerPixel={40} maxWidth={50} />);
    scale = screen.getByRole("img", { name: "Map scale, 2 km" });
    expect(
      scale.querySelector<SVGSVGElement>(".dn-base-ui-map-scale-line")?.style
        .width,
    ).toBe("50px");
  });

  it("renders an imperial scale in feet or miles with the same scale input", () => {
    const { rerender } = render(
      <MapScale metersPerPixel={8} units="imperial" />,
    );
    expect(
      screen.getByRole("img", { name: "Map scale, 2,000 ft" }).textContent,
    ).toBe("2,000 ft");

    rerender(<MapScale metersPerPixel={40} units="imperial" />);
    const scale = screen.getByRole("img", { name: "Map scale, 2 mi" });
    const line = scale.querySelector<SVGSVGElement>(
      ".dn-base-ui-map-scale-line",
    );
    expect(Number.parseFloat(line?.style.width ?? "")).toBeCloseTo(80.4672);
  });

  it("accepts local size and emphasis while leaving omitted scopes to the parent", () => {
    render(
      <>
        <MapScale metersPerPixel={2} size="lg" emphasis="ghost-secondary" />
        <MapScale metersPerPixel={1} />
      </>,
    );

    const explicit = screen.getByRole("img", { name: "Map scale, 200 m" });
    expect(explicit.getAttribute("data-dn-size")).toBe("lg");
    expect(explicit.getAttribute("data-dn-emphasis")).toBe("ghost-secondary");

    const inherited = screen.getByRole("img", { name: "Map scale, 100 m" });
    expect(inherited.hasAttribute("data-dn-size")).toBe(false);
    expect(inherited.hasAttribute("data-dn-emphasis")).toBe(false);
  });

  it("aligns the label to the ruler start and uses step-down monospace typography", () => {
    const styles = readFileSync(
      "./src/react/components/MapScale/MapScale.css",
      "utf8",
    );

    expect(styles).toMatch(/align-items: flex-start;/);
    expect(styles).toMatch(/color: var\(--dn-color-text-current\);/);
    expect(styles).toMatch(/font-family: var\(--dn-font-family-mono\);/);
    expect(styles).toMatch(/font-size: var\(--dn-size-step-down-font\);/);
    expect(styles).toMatch(/line-height: var\(--dn-size-step-down-line\);/);
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])(
    "omits the legend when the scale is %s",
    (metersPerPixel) => {
      render(<MapScale metersPerPixel={metersPerPixel} />);
      expect(screen.queryByRole("img")).toBeNull();
    },
  );

  it("omits the legend when the maximum width is non-positive", () => {
    render(<MapScale metersPerPixel={2} maxWidth={0} />);
    expect(screen.queryByRole("img")).toBeNull();
  });
});
