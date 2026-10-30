import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Indicator } from "../../index";

describe("Indicator", () => {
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
