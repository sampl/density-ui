// @vitest-environment jsdom
// cspell:ignore unstub

import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import SemanticColorComparisonExample from "./SemanticColorComparisonExample";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("each semantic color is demonstrated on the same samples without tinting the row", () => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(private readonly callback: ResizeObserverCallback) {}

      observe(target: Element) {
        if (target.classList.contains("dn-base-ui-chart-body")) {
          this.callback(
            [{ contentRect: { width: 112 } } as ResizeObserverEntry],
            this,
          );
        }
      }

      disconnect() {}
      unobserve() {}
    },
  );
  render(<SemanticColorComparisonExample />);

  const table = screen.getByRole("table");
  expect(
    within(table)
      .getAllByRole("columnheader")
      .map((header) => header.textContent),
  ).toEqual(["Color", "Name", "Badge", "Text", "Bar chart"]);

  const rows = within(table).getAllByRole("row").slice(1);
  expect(rows).toHaveLength(4);

  const palette = [
    { label: "Normal", color: null, chartColor: "chart-1" },
    { label: "Destructive", color: "destructive", chartColor: "negative" },
    { label: "Warning", color: "warning", chartColor: "chart-3" },
    { label: "Success", color: "success", chartColor: "positive" },
  ];
  for (const [index, { label, color, chartColor }] of palette.entries()) {
    const row = rows[index];
    const [colorCell, nameCell, badgeCell, textCell, chartCell] =
      within(row).getAllByRole("cell");
    expect(row.hasAttribute("data-dn-color")).toBe(false);
    expect(within(colorCell).getByText(label)).toBeTruthy();
    const swatch = colorCell.querySelector(
      '[data-dn-indicator-style="swatch"]',
    );
    expect(swatch?.getAttribute("data-dn-color")).toBe(color);

    const avatar = within(nameCell).getByRole("img", { name: "Maya Chen" });
    expect(within(nameCell).queryByText("Maya Chen")).toBeNull();
    if (color) {
      expect(avatar.getAttribute("style")).toContain(
        `--dn-color-${color}-foreground`,
      );
    } else {
      expect(avatar.hasAttribute("data-dn-avatar-ring")).toBe(false);
    }
    expect(
      within(badgeCell).getByText("Status").getAttribute("data-dn-color"),
    ).toBe(color);
    expect(textCell.textContent).toBe("Foo bar");
    expect(textCell.getAttribute("data-dn-color")).toBe(color);
    const spark = within(chartCell).getByRole("img", {
      name: `${label} sample trend`,
    });
    const chart = spark.closest<HTMLElement>("[data-dn-chart-spark]");
    expect(spark.querySelectorAll('[data-dn-chart-mark="bar"]')).toHaveLength(
      18,
    );
    expect(chart?.getAttribute("data-dn-chart-color")).toBe(chartColor);
    expect(chart?.style.getPropertyValue("--dn-color-chart-series-3")).toBe(
      color === "warning" ? "var(--dn-color-warning)" : "",
    );
  }
});
