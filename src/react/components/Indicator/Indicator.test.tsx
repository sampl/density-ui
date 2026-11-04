import { readFileSync } from "node:fs";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Indicator, setDensityDebugMode } from "../../index";

describe("Indicator", () => {
  it("colors both neutral dots and semantic swatches in debug mode", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Indicator/Indicator.css",
      "utf8",
    );
    document.head.append(style);

    try {
      const { container } = render(
        <>
          <Indicator />
          <Indicator color="success" indicatorStyle="swatch" />
        </>,
      );
      const markers = [...container.querySelectorAll(".dn-base-ui-indicator")];
      const colors = () =>
        markers.map((marker) => getComputedStyle(marker).color);
      const normal = colors();

      setDensityDebugMode(true);
      expect(colors()).toEqual(markers.map(() => "var(--dn-color-debug)"));

      setDensityDebugMode(false);
      expect(colors()).toEqual(normal);
    } finally {
      setDensityDebugMode(false);
      style.remove();
    }
  });

  it("sets its explicit size while remaining a decorative dot by default", () => {
    const { container } = render(<Indicator color="success" size="2xl" />);
    const indicator = container.querySelector(".dn-base-ui-indicator");

    expect(indicator?.getAttribute("aria-hidden")).toBe("true");
    expect(indicator?.getAttribute("data-dn-color")).toBe("success");
    expect(indicator?.getAttribute("data-dn-size")).toBe("2xl");
    expect(indicator?.getAttribute("data-dn-indicator-style")).toBe("dot");
    expect(indicator?.getAttribute("data-dn-radius")).toBe("full");
  });

  it("renders a compact rounded swatch when requested", () => {
    const { container } = render(<Indicator indicatorStyle="swatch" />);
    const indicator = container.querySelector(".dn-base-ui-indicator");

    expect(indicator?.getAttribute("data-dn-indicator-style")).toBe("swatch");
    expect(indicator?.getAttribute("data-dn-radius")).toBe("2xs");
  });
});
