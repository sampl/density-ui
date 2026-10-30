import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Legend } from "../../index";

describe("Legend", () => {
  const items = [
    { color: "success" as const, title: "Revenue", subtitle: "$120k" },
    { color: "warning" as const, title: "Cost" },
  ];

  it("renders decorative swatches and item labels by default", () => {
    const { container } = render(<Legend items={items} />);
    const indicators = container.querySelectorAll(".dn-base-ui-indicator");

    expect(indicators).toHaveLength(2);
    expect(indicators[0]?.getAttribute("data-dn-color")).toBe("success");
    expect(indicators[0]?.getAttribute("data-dn-indicator-style")).toBe(
      "swatch",
    );
    expect(screen.getByText("Revenue")).toBeTruthy();
    expect(screen.getByText("$120k")).toBeTruthy();
  });

  it("passes custom style and size to every indicator", () => {
    const { container } = render(
      <Legend aria-label="Revenue" items={items} legendStyle="dot" size="xl" />,
    );
    const indicators = container.querySelectorAll(".dn-base-ui-indicator");

    for (const indicator of indicators) {
      expect(indicator.getAttribute("data-dn-indicator-style")).toBe("dot");
      expect(indicator.getAttribute("data-dn-size")).toBe("xl");
    }
    expect(screen.getByText("Revenue").getAttribute("data-dn-size")).toBe("lg");
    expect(screen.getByText("$120k").getAttribute("data-dn-size")).toBe("md");
  });

  it("wraps horizontally by default and supports a vertical orientation", () => {
    const { container, rerender } = render(<Legend items={items} />);
    const legend = container.querySelector(".dn-base-ui-legend");

    expect(legend?.getAttribute("data-dn-legend-orientation")).toBe(
      "horizontal",
    );

    rerender(<Legend items={items} orientation="vertical" />);

    expect(legend?.getAttribute("data-dn-legend-orientation")).toBe("vertical");
  });
});
