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

  it("supports chart colors beside existing semantic status colors", () => {
    const { container } = render(
      <Legend
        items={[
          { color: "chart-1", title: "Database", subtitle: "480 GB" },
          { color: "chart-2", title: "Backups", subtitle: "160 GB" },
          { color: "chart-3", title: "Logs", subtitle: "120 GB" },
          { color: "positive", title: "Growth" },
          { color: "negative", title: "Decline" },
          { color: "neutral", title: "No change" },
          { color: "success", title: "Healthy" },
        ]}
      />,
    );
    const markers = container.querySelectorAll(".dn-base-ui-indicator");
    expect(
      Array.from(markers, (marker) =>
        marker.getAttribute("data-dn-legend-color"),
      ),
    ).toEqual([
      "chart-1",
      "chart-2",
      "chart-3",
      "positive",
      "negative",
      "neutral",
      "success",
    ]);
    expect(markers[0].hasAttribute("data-dn-color")).toBe(false);
    expect(markers[6].getAttribute("data-dn-color")).toBe("success");
    for (const marker of markers)
      expect(marker.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByText("Database")).toBeTruthy();
    expect(screen.getByText("480 GB")).toBeTruthy();
    expect(
      container.querySelector(".dn-base-ui-legend-item-content")?.textContent,
    ).toBe("Database 480 GB");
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
