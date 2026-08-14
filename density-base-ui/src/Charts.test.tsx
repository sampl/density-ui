import { readFileSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { densitySizes } from "density-css/contract";
import * as densityBaseUi from "./index";
import {
  AreaChart,
  BarChart,
  Histogram,
  LineChart,
  PieChart,
  ScatterPlot,
  type PieChartProps,
} from "./index";
import { getYScale } from "./chartScales";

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
    ["bar", <BarChart aria-label="Bar" data={valueData} />],
    ["histogram", <Histogram aria-label="Histogram" data={[1, 2, 3, 4]} />],
    ["pie", <PieChart aria-label="Pie" data={valueData} />],
  ])("renders %s chart marks", (kind, chart) => {
    const { container } = render(chart);
    expect(
      container.querySelectorAll(`[data-dn-chart-mark="${kind}"]`).length,
    ).toBeGreaterThan(0);
  });

  it.each([
    ["line", <LineChart aria-label="Line" data={cartesianData} />],
    ["area", <AreaChart aria-label="Area" data={cartesianData} />],
  ])(
    "uses invisible focusable interaction targets for %s charts",
    (kind, chart) => {
      const { container } = render(chart);
      const marks = container.querySelectorAll<SVGCircleElement>(
        `[data-dn-chart-mark="${kind}"]`,
      );

      expect(marks).toHaveLength(cartesianData.length);
      marks.forEach((mark) => {
        expect(mark.getAttribute("r")).toBe("8");
        expect(mark.getAttribute("tabindex")).toBe("0");
      });
    },
  );

  it("zooms the data y-domain with symmetric five-percent padding", () => {
    expect(getYScale([100, 200], 100, "data")?.domain()).toEqual([95, 205]);
    expect(getYScale([100, 200], 100)?.domain()[0]).toBe(0);
    expect(getYScale([20, 20], 100, "data")?.domain()).toEqual([19, 21]);
    expect(getYScale([0, 0], 100, "data")?.domain()).toEqual([-1, 1]);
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
    expect(container.querySelector("svg")?.getAttribute("height")).toBe("16");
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

  it("can hide dense bar-chart x-axis labels without removing accessible bars", () => {
    const { container, rerender } = render(
      <BarChart aria-label="Bar" data={valueData} />,
    );
    expect(screen.getByText("One")).toBeTruthy();
    expect(screen.getByText("Two")).toBeTruthy();

    rerender(
      <BarChart aria-label="Bar" data={valueData} showXAxisLabels={false} />,
    );

    const axisLabels = container.querySelectorAll(
      '.dn-base-ui-chart-axes [data-dn-presentation="label"]',
    );
    expect(
      Array.from(axisLabels).some((label) => label.textContent === "One"),
    ).toBe(false);
    expect(
      Array.from(axisLabels).some((label) => label.textContent === "Two"),
    ).toBe(false);
    expect(container.querySelector(".dn-base-ui-chart-axis")).toBeTruthy();
    expect(screen.getByLabelText("One: 2")).toBeTruthy();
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

  it.each(densitySizes)(
    "applies %s Density size and emphasis to chart headings and labels",
    (size) => {
      const { container } = render(
        <LineChart
          aria-label="Trend"
          data={cartesianData}
          emphasis="primary"
          size={size}
          title="Revenue"
          subtitle="Last seven days"
          childrenStart="Start"
          childrenEnd="End"
        />,
      );
      const title = screen.getByText("Revenue");
      const subtitle = screen.getByText("Last seven days");
      const axisLabels = container.querySelectorAll(
        '.dn-base-ui-chart-axes [data-dn-presentation="label"]',
      );

      const heading = title.closest(".dn-base-ui-section-title");
      expect(heading?.getAttribute("data-dn-emphasis")).toBe("primary");
      expect(heading?.getAttribute("data-dn-size")).toBe(size);
      expect(subtitle.closest(".dn-base-ui-section-title")).toBe(heading);
      expect(screen.getByText("Start")).toBeTruthy();
      expect(screen.getByText("End").className).toBe(
        "dn-base-ui-section-title-end",
      );
      expect(axisLabels.length).toBeGreaterThan(0);
      axisLabels.forEach((label) => {
        expect(label.getAttribute("data-dn-emphasis")).toBe("primary");
        expect(label.getAttribute("data-dn-size")).toBe(size);
      });
    },
  );

  it("keeps chart headings out of spark charts", () => {
    render(
      <LineChart
        aria-label="Trend"
        data={cartesianData}
        spark
        subtitle="Last seven days"
        title="Revenue"
      />,
    );

    expect(screen.queryByText("Revenue")).toBeNull();
    expect(screen.queryByText("Last seven days")).toBeNull();
  });

  it.each(densitySizes)(
    "applies %s Density size to histogram axis labels",
    (size) => {
      const { container } = render(
        <Histogram aria-label="Histogram" data={[1, 2, 3, 4]} size={size} />,
      );
      const axisLabels = container.querySelectorAll(
        'svg [data-dn-presentation="label"]',
      );

      expect(axisLabels.length).toBeGreaterThan(0);
      axisLabels.forEach((label) => {
        expect(label.getAttribute("data-dn-size")).toBe(size);
      });
    },
  );

  it("uses each SVG label's local Density font token", () => {
    const chartCss = readFileSync("./src/Chart.css", "utf8");

    expect(chartCss).toContain("font-size: var(--dn-size-current-font)");
  });

  it("uses a thinner shared line stroke for line and area charts", () => {
    const chartCss = readFileSync("./src/Chart.css", "utf8");

    expect(chartCss).toMatch(
      /\.dn-base-ui-chart-line\s*\{[^}]*stroke-width: 1\.5;/s,
    );
  });

  it("aligns chart heading end content to the trailing edge", () => {
    const sectionTitleCss = readFileSync("./src/SectionTitle.css", "utf8");

    expect(sectionTitleCss).toMatch(
      /\.dn-base-ui-section-title-end\s*\{[^}]*justify-self: end;/s,
    );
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

  it("keeps line chart data available through keyboard tooltips without visible dots", () => {
    render(<LineChart aria-label="Line" data={cartesianData} />);
    fireEvent.focus(screen.getByLabelText("1: 2"));
    expect(screen.getByRole("status").textContent).toContain("2");
  });

  it("keeps ChartAxis private for now", () => {
    expect(densityBaseUi).not.toHaveProperty("ChartAxis");
    expect(densityBaseUi).not.toHaveProperty("ChartAxes");
  });

  it("colors SVG chart elements in debug mode", () => {
    const debugCss = readFileSync("../density-css/src/debug.css", "utf8");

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

  it("renders each distinct histogram observation as a thin counted bar", () => {
    const { container } = render(
      <Histogram aria-label="Histogram" data={[12, 12, 24, 36, 36, 36]} />,
    );
    const bars = container.querySelectorAll<SVGRectElement>(
      '[data-dn-chart-mark="histogram"]',
    );

    expect(bars).toHaveLength(3);
    bars.forEach((bar) => {
      expect(Number(bar.getAttribute("width"))).toBeLessThanOrEqual(4);
    });
    expect(bars[0]?.getAttribute("aria-label")).toBe("12: 2");
    expect(Number(bars[2]?.getAttribute("height"))).toBeGreaterThan(
      Number(bars[0]?.getAttribute("height")),
    );
  });

  it("uses distinct series colors for pie slices, including legacy color props", () => {
    const { container } = render(
      <PieChart
        {...({ color: "negative" } as PieChartProps & { color: "negative" })}
        aria-label="Pie"
        data={valueData}
      />,
    );
    const slices = container.querySelectorAll<SVGPathElement>(
      '[data-dn-chart-mark="pie"]',
    );

    expect(slices[0]?.style.fill).toBe("var(--dn-color-chart-series-1)");
    expect(slices[1]?.style.fill).toBe("var(--dn-color-chart-series-2)");
  });

  it("fades area chart fills to transparent at the chart baseline", () => {
    const { container } = render(
      <AreaChart aria-label="Area" data={cartesianData} />,
    );
    const gradient = container.querySelector("linearGradient");
    const area = container.querySelector(".dn-base-ui-chart-area");
    const stops = gradient?.querySelectorAll("stop");

    expect(gradient?.getAttribute("gradientUnits")).toBe("userSpaceOnUse");
    expect(gradient?.getAttribute("y1")).toBe("8");
    expect(gradient?.getAttribute("y2")).toBe("212");
    expect(stops?.[0]?.getAttribute("stop-opacity")).toBe("0.2");
    expect(stops?.[1]?.getAttribute("stop-opacity")).toBe("0");
    expect(area?.getAttribute("fill")).toBe(
      `url(#${gradient?.getAttribute("id")})`,
    );
  });

  it("fills data-domain area charts to their lower padded bound", () => {
    const { container } = render(
      <AreaChart aria-label="Area" data={cartesianData} yDomain="data" />,
    );
    const area = container.querySelector(".dn-base-ui-chart-area");
    const linePath = area?.getAttribute("d");

    expect(linePath).toContain("L434,204");
  });
});
