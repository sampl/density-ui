import { readFileSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import * as densityBaseUi from "./index";
import {
  AreaChart,
  BarChart,
  Histogram,
  LineChart,
  PieChart,
  ScatterPlot,
} from "./index";

const cartesianData = [
  { x: 1, y: 2 },
  { x: 2, y: 4 },
];
const valueData = [
  { label: "One", value: 2 },
  { label: "Two", value: 4 },
];

let observedChartWidth: number | null = null;

class ResizeObserverMock {
  private readonly callback: ResizeObserverCallback;

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
  }

  observe() {
    if (observedChartWidth == null) return;
    this.callback(
      [
        {
          contentRect: { width: observedChartWidth },
        } as ResizeObserverEntry,
      ],
      this as ResizeObserver,
    );
  }

  disconnect() {}

  unobserve() {}
}

describe("charts", () => {
  beforeEach(() => {
    observedChartWidth = null;
    Object.defineProperty(globalThis, "ResizeObserver", {
      configurable: true,
      value: ResizeObserverMock,
    });
  });

  it.each([
    ["scatter", <ScatterPlot aria-label="Scatter" data={cartesianData} />],
    ["line", <LineChart aria-label="Line" data={cartesianData} />],
    ["area", <AreaChart aria-label="Area" data={cartesianData} />],
    ["bar", <BarChart aria-label="Bar" data={valueData} />],
    ["histogram", <Histogram aria-label="Histogram" data={[1, 2, 3, 4]} />],
    ["pie", <PieChart aria-label="Pie" data={valueData} />],
  ])("renders %s chart marks", (kind, chart) => {
    const { container } = render(chart);
    expect(
      container.querySelectorAll(`[data-dn-chart-mark="${kind}"]`).length,
    ).toBeGreaterThan(0);
  });

  it("uses the selected semantic color and compact spark layout", () => {
    const { container } = render(
      <LineChart
        aria-label="Trend"
        color="positive"
        data={cartesianData}
        spark
      />,
    );
    const chart = container.querySelector<HTMLElement>("[data-dn-chart-color]");
    expect(chart?.dataset.dnChartColor).toBe("positive");
    expect(chart?.dataset.dnChartSpark).toBe("true");
    expect(container.querySelector(".dn-base-ui-chart-axes")).toBeNull();
    expect(container.querySelector("svg")?.getAttribute("height")).toBe("32");
  });

  it.each([
    ["line", <LineChart aria-label="Line" data={cartesianData} />],
    ["bar", <BarChart aria-label="Bar" data={valueData} />],
    ["histogram", <Histogram aria-label="Histogram" data={[1, 2, 3, 4]} />],
    ["pie", <PieChart aria-label="Pie" data={valueData} />],
  ])("keeps %s SVG geometry proportional", (_kind, chart) => {
    const { container } = render(chart);
    expect(
      container.querySelector("svg")?.getAttribute("preserveAspectRatio"),
    ).toBeNull();
  });

  it("recalculates D3 geometry from the observed chart width", () => {
    observedChartWidth = 720;
    const { container } = render(
      <BarChart aria-label="Bar" data={valueData} />,
    );
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe(
      "0 0 720 240",
    );
  });

  it("applies Density size and emphasis to chart labels", () => {
    const { container } = render(
      <LineChart
        aria-label="Trend"
        data={cartesianData}
        emphasis="primary"
        size="lg"
        title="Revenue"
      />,
    );
    const title = screen.getByText("Revenue");
    const axisLabels = container.querySelectorAll(
      '.dn-base-ui-chart-axes [data-dn-presentation="label"]',
    );

    expect(title.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(title.getAttribute("data-dn-size")).toBe("lg");
    expect(axisLabels.length).toBeGreaterThan(0);
    axisLabels.forEach((label) => {
      expect(label.getAttribute("data-dn-emphasis")).toBe("primary");
      expect(label.getAttribute("data-dn-size")).toBe("md");
    });
  });

  it("renders vertical Stat values in tooltips for keyboard-focused marks", () => {
    render(<ScatterPlot aria-label="Scatter" data={cartesianData} />);
    fireEvent.focus(screen.getByLabelText("1: 2"));
    const tooltip = screen.getByRole("status");
    const stat = tooltip.querySelector("[data-dn-orientation]");
    const value = tooltip.querySelector('[data-dn-presentation="number"]');

    expect(tooltip.textContent).toContain("1");
    expect(tooltip.textContent).toContain("2");
    expect(stat?.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(value?.textContent).toBe("2");
    expect(value?.closest("[data-dn-stat-value-group]")).toBeTruthy();
  });

  it("keeps ChartAxis private for now", () => {
    expect(densityBaseUi).not.toHaveProperty("ChartAxis");
    expect(densityBaseUi).not.toHaveProperty("ChartAxes");
  });

  it("colors SVG chart elements in debug mode", () => {
    const debugCss = readFileSync(
      "../density-css/src/debug.css",
      "utf8",
    );

    expect(debugCss).toContain("[data-dn-chart-mark]");
    expect(debugCss).toContain(".dn-base-ui-chart-area");
    expect(debugCss).toContain(".dn-base-ui-chart-axis");
    expect(debugCss).toContain(".dn-base-ui-chart-grid");
    expect(debugCss).toContain(".dn-base-ui-chart-line");
    expect(debugCss).toContain("fill: var(--dn-color-debug)");
    expect(debugCss).toContain("stroke: var(--dn-color-debug)");
  });

  it("renders accessible empty and invalid states", () => {
    const { rerender } = render(<BarChart aria-label="Bar" data={[]} />);
    expect(screen.getByRole("status").textContent).toContain(
      "No data available.",
    );
    rerender(<Histogram aria-label="Histogram" data={[Number.NaN]} />);
    expect(screen.getByRole("status").textContent).toContain(
      "Chart data is invalid.",
    );
  });

  it("defaults pie charts to doughnuts and supports pie mode", () => {
    const { container, rerender } = render(
      <PieChart aria-label="Pie" data={valueData} />,
    );
    expect(container.querySelector("path")?.getAttribute("d")).toContain("A");
    rerender(<PieChart aria-label="Pie" data={valueData} variant="pie" />);
    expect(
      container.querySelectorAll('[data-dn-chart-mark="pie"]'),
    ).toHaveLength(2);
  });
});
