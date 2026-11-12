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

  it("renders chart, status, and named colors in the supplied item order", () => {
    const { container } = render(
      <Legend
        items={[
          { color: "chart-3", title: "Database", subtitle: "480 GB" },
          { color: "chart-1", title: "Backups", subtitle: "160 GB" },
          { color: "chart-2", title: "Logs", subtitle: "120 GB" },
          { color: "positive", title: "Growth" },
          { color: "negative", title: "Decline" },
          { color: "neutral", title: "No change" },
          { color: "success", title: "Healthy" },
          { color: "purple", title: "Archive" },
        ]}
      />,
    );
    const markers = container.querySelectorAll(".dn-base-ui-indicator");
    expect(
      Array.from(markers, (marker) =>
        marker.getAttribute("data-dn-legend-color"),
      ),
    ).toEqual([
      "chart-3",
      "chart-1",
      "chart-2",
      "positive",
      "negative",
      "neutral",
      "success",
      "purple",
    ]);
    expect(markers[0].hasAttribute("data-dn-color")).toBe(false);
    expect(markers[6].getAttribute("data-dn-color")).toBe("success");
    expect(markers[7].getAttribute("data-dn-color")).toBe("purple");
    for (const marker of markers)
      expect(marker.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByText("Database")).toBeTruthy();
    expect(screen.getByText("480 GB")).toBeTruthy();
    expect(
      container.querySelector(".dn-base-ui-legend-item-content")?.textContent,
    ).toBe("Database 480 GB");
  });

  it.each([
    ["red", "destructive"],
    ["yellow", "warning"],
    ["green", "success"],
  ] as const)("uses separate theme colors for %s and %s", (hue, semantic) => {
    const { container } = render(
      <Legend
        items={[
          { color: hue, title: "Named" },
          { color: semantic, title: "Semantic" },
        ]}
      />,
    );
    const markers = container.querySelectorAll<HTMLElement>(
      ".dn-base-ui-legend-indicator",
    );
    expect(
      Array.from(markers, (marker) =>
        marker.style.getPropertyValue("--dn-chart-color"),
      ),
    ).toEqual([`var(--dn-color-${hue})`, `var(--dn-color-${semantic})`]);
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
