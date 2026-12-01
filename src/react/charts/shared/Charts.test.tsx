import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { densitySizes } from "../../../core/index";
import * as densityBaseUi from "../../index";
import {
  AreaChart,
  BarChart,
  Histogram,
  LineChart,
  PieChart,
  ScatterPlot,
  type PieChartProps,
} from "../../index";
import { ChartAxis } from "./ChartAxis";
import { CHART_WIDTH } from "./ChartFrame";
import { getYScale } from "./chartScales";
import { getCategoricalTickValues, getTickCount } from "./chartTicks";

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
    this.callback(
      [
        {
          contentRect: { width: observedChartWidth ?? CHART_WIDTH },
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
    ["red", "red"],
    ["blue", "blue"],
    ["purple", "purple"],
    ["green", "green"],
    ["yellow", "yellow"],
    ["success", "success"],
    ["warning", "warning"],
    ["destructive", "destructive"],
    ["chart-5", "chart-series-5"],
  ] as const)(
    "resolves %s to the %s theme mark on the chart and individual bars",
    (color, hue) => {
      const style = document.createElement("style");
      style.textContent = readFileSync(
        "src/react/charts/shared/Chart.css",
        "utf8",
      );
      document.head.append(style);
      try {
        const { container } = render(
          <BarChart
            aria-label="Shared colors"
            color={color}
            data={[
              { label: "Default", value: 1 },
              { label: "Override", value: 2, color },
            ]}
          />,
        );
        const frame = container.querySelector(".dn-base-ui-chart")!;
        const override = screen.getByRole("img", { name: "Override: 2" });
        for (const element of [frame, override]) {
          expect(element.getAttribute("data-dn-chart-color")).toBe(color);
          expect(
            getComputedStyle(element).getPropertyValue("--dn-chart-color"),
          ).toBe(`var(--dn-color-${hue})`);
        }
      } finally {
        style.remove();
      }
    },
  );

  it("uses per-bar colors when supplied and inherits the chart color otherwise", () => {
    const { container } = render(
      <BarChart
        aria-label="Bar color overrides"
        color="chart-2"
        data={[
          { label: "Default", value: 1 },
          { label: "Palette", value: 2, color: "chart-4" },
          { label: "Success", value: 3, color: "success" },
          { label: "Warning", value: 4, color: "warning" },
          { label: "Error", value: 5, color: "destructive" },
        ]}
      />,
    );

    expect(
      container
        .querySelector(".dn-base-ui-chart")
        ?.getAttribute("data-dn-chart-color"),
    ).toBe("chart-2");
    expect(
      screen
        .getByRole("img", { name: "Default: 1" })
        .getAttribute("data-dn-chart-color"),
    ).toBeNull();
    for (const [name, color] of [
      ["Palette: 2", "chart-4"],
      ["Success: 3", "success"],
      ["Warning: 4", "warning"],
      ["Error: 5", "destructive"],
    ]) {
      expect(
        screen.getByRole("img", { name }).getAttribute("data-dn-chart-color"),
      ).toBe(color);
    }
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

  it.each([
    ["area", <AreaChart aria-label="Area" animate data={cartesianData} />],
    ["line", <LineChart aria-label="Line" animate data={cartesianData} />],
  ])("draws %s chart lines from start to end when enabled", (_kind, chart) => {
    const { container } = render(chart);

    const line = container.querySelector(".dn-base-ui-chart-line-drawing");
    expect(line).toBeTruthy();
    expect(line?.getAttribute("pathLength")).toBe("1");
  });

  it.each([LineChart, AreaChart])(
    "keeps the scrubber on the animated stroke tip until the entrance ends",
    (Chart) => {
      let offset = "1px";
      let nextFrame: FrameRequestCallback | undefined;
      const getComputedStyle = window.getComputedStyle;
      const styleMock = vi
        .spyOn(window, "getComputedStyle")
        .mockImplementation((element, pseudoElement) => {
          const style = getComputedStyle(element, pseudoElement);
          if (element.classList.contains("dn-base-ui-chart-line-drawing")) {
            const path = element as SVGPathElement;
            path.getTotalLength = () => 500;
            path.getPointAtLength = (length) =>
              ({
                x: (length / 500) * 434,
                y: 102 - (length / 500) * 102,
              }) as DOMPoint;
            style.strokeDashoffset = offset;
          }
          return style;
        });
      const frameMock = vi
        .spyOn(window, "requestAnimationFrame")
        .mockImplementation((callback) => {
          nextFrame = callback;
          return 1;
        });

      try {
        const { container, unmount } = render(
          <Chart aria-label="Trend" animate data={cartesianData} />,
        );
        const dot = container.querySelector(".dn-base-ui-chart-scrubber")!;
        expect(dot.getAttribute("cx")).toBe("0");
        expect(dot.getAttribute("cy")).toBe("102");

        fireEvent.mouseMove(dot.parentElement!, { clientX: 50 });
        expect(dot.getAttribute("cx")).toBe("0");
        expect(screen.queryByRole("status")).toBeNull();

        offset = "0.5px";
        act(() => nextFrame?.(16));
        expect(dot.getAttribute("cx")).toBe("217");
        expect(dot.getAttribute("cy")).toBe("51");

        offset = "0px";
        act(() => nextFrame?.(32));
        expect(dot.getAttribute("cx")).toBe("0");
        expect(screen.getByRole("status").textContent).toContain("2");

        fireEvent.mouseLeave(dot.parentElement!);
        expect(dot.getAttribute("cx")).toBe("434");
        expect(dot.getAttribute("cy")).toBe("0");
        expect(screen.queryByRole("status")).toBeNull();

        unmount();
      } finally {
        styleMock.mockRestore();
        frameMock.mockRestore();
      }
    },
  );

  it("rests on the latest point when CSS skips the entrance animation", () => {
    const { container } = render(
      <LineChart aria-label="Trend" animate data={cartesianData} />,
    );
    const dot = container.querySelector(".dn-base-ui-chart-scrubber")!;
    expect(dot.getAttribute("cx")).toBe("434");
    expect(dot.getAttribute("cy")).toBe("0");
  });

  it.each([LineChart, AreaChart])(
    "defaults the scrubber on for full charts and off for sparklines",
    (Chart) => {
      const { container, rerender } = render(
        <Chart aria-label="Trend" data={cartesianData} />,
      );
      const dot = () => container.querySelector(".dn-base-ui-chart-scrubber");
      const latestMark = container.querySelectorAll("[data-dn-chart-mark]")[1];
      expect(dot()?.getAttribute("cx")).toBe(latestMark?.getAttribute("cx"));
      expect(dot()?.getAttribute("cy")).toBe(latestMark?.getAttribute("cy"));
      const fillDiameter = () =>
        2 * Number(dot()?.getAttribute("r")) -
        Number(dot()?.getAttribute("stroke-width"));
      expect(fillDiameter()).toBeGreaterThanOrEqual(8);
      expect(fillDiameter()).toBeLessThanOrEqual(10);

      rerender(
        <Chart aria-label="Trend" data={cartesianData} scrubber={false} />,
      );
      expect(dot()).toBeNull();

      rerender(<Chart aria-label="Trend" data={cartesianData} spark />);
      expect(dot()).toBeNull();

      rerender(
        <Chart aria-label="Trend" data={cartesianData} scrubber spark />,
      );
      expect(fillDiameter()).toBeGreaterThan(0);
      expect(fillDiameter()).toBeLessThan(8);
    },
  );

  it.each([LineChart, AreaChart])(
    "snaps the scrubber and tooltip to the nearest x anywhere in the plot",
    (Chart) => {
      const { container } = render(
        <Chart
          aria-label="Trend"
          data={[
            { label: "Earlier", x: 1, y: 2 },
            { label: "Latest", x: 2, y: 4 },
          ]}
        />,
      );
      const dot = container.querySelector(".dn-base-ui-chart-scrubber")!;
      const surface = dot.parentElement!.querySelector(":scope > rect")!;
      expect(screen.queryByRole("status")).toBeNull();

      fireEvent.mouseMove(surface, { clientX: 216, clientY: 200 });
      expect(dot.getAttribute("cx")).toBe("0");
      expect(dot.getAttribute("cy")).toBe("102");
      expect(screen.getByRole("status").textContent).toContain("Earlier");
      expect(screen.getByRole("status").style.left).toBe("38px");

      fireEvent.mouseMove(surface, { clientX: 218, clientY: 200 });
      expect(dot.getAttribute("cx")).toBe("434");
      expect(dot.getAttribute("cy")).toBe("0");
      expect(screen.getByRole("status").textContent).toContain("Latest");
      expect(screen.getByRole("status").style.left).toBe("472px");

      fireEvent.mouseLeave(surface);
      expect(dot.getAttribute("cx")).toBe("434");
      expect(dot.getAttribute("cy")).toBe("0");
      expect(screen.queryByRole("status")).toBeNull();
    },
  );

  it("uses pointer height to choose between observations at the same x", () => {
    const { container } = render(
      <LineChart
        aria-label="Trend"
        data={[
          { x: 1, y: 2 },
          { x: 1, y: 4 },
        ]}
      />,
    );
    const dot = container.querySelector(".dn-base-ui-chart-scrubber")!;
    fireEvent.mouseMove(dot.parentElement!, { clientX: 215, clientY: 60 });
    expect(dot.getAttribute("cx")).toBe("217");
    expect(dot.getAttribute("cy")).toBe("102");
  });

  it.each([LineChart, AreaChart])(
    "keeps plot-wide tooltips available with the scrubber disabled",
    (Chart) => {
      const { container } = render(
        <Chart aria-label="Trend" data={cartesianData} scrubber={false} />,
      );
      const surface = container.querySelector("svg g > rect")!;
      expect(container.querySelector(".dn-base-ui-chart-scrubber")).toBeNull();

      fireEvent.mouseMove(surface, { clientX: 50, clientY: 200 });
      expect(screen.getByRole("status").textContent).toContain("2");
      fireEvent.mouseLeave(surface);
      expect(screen.queryByRole("status")).toBeNull();
    },
  );

  it.each([LineChart, AreaChart])(
    "can disable pointer and keyboard tooltips without disabling the scrubber",
    (Chart) => {
      const { container } = render(
        <Chart aria-label="Trend" data={cartesianData} tooltip={false} />,
      );
      const dot = container.querySelector(".dn-base-ui-chart-scrubber")!;
      fireEvent.mouseMove(dot.parentElement!, { clientX: 50, clientY: 200 });
      expect(dot.getAttribute("cx")).toBe("0");
      expect(screen.queryByRole("status")).toBeNull();

      fireEvent.mouseLeave(dot.parentElement!);
      fireEvent.focus(screen.getByLabelText("1: 2"));
      expect(screen.queryByRole("status")).toBeNull();
    },
  );

  it.each([
    ["bar", <BarChart aria-label="Bar" animate data={valueData} />],
    ["histogram", <Histogram aria-label="Histogram" animate data={[1, 2]} />],
  ])("animates %s marks from the bottom when enabled", (kind, chart) => {
    const { container } = render(chart);
    const marks = container.querySelectorAll(
      `[data-dn-chart-mark="${kind}"].dn-base-ui-chart-reveal-from-bottom`,
    );

    expect(marks.length).toBeGreaterThan(0);
  });

  it.each([
    ["area", <AreaChart aria-label="Area" data={cartesianData} />],
    ["line", <LineChart aria-label="Line" data={cartesianData} />],
    ["bar", <BarChart aria-label="Bar" data={valueData} />],
    ["histogram", <Histogram aria-label="Histogram" data={[1, 2]} />],
  ])("keeps %s chart animation opt-in", (_kind, chart) => {
    const { container } = render(chart);

    expect(
      container.querySelector(
        ".dn-base-ui-chart-line-drawing, .dn-base-ui-chart-reveal-from-bottom",
      ),
    ).toBeNull();
  });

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
      ".dn-base-ui-chart-axes text",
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
        ".dn-base-ui-chart-axes text",
      );

      const heading = title.closest(".dn-base-ui-heading");
      expect(heading?.getAttribute("data-dn-emphasis")).toBe("primary");
      expect(heading?.getAttribute("data-dn-size")).toBe(size);
      expect(subtitle.closest(".dn-base-ui-heading")).toBe(heading);
      expect(screen.getByText("Start")).toBeTruthy();
      expect(screen.getByText("End").className).toBe("dn-base-ui-heading-end");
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
      const axisLabels = container.querySelectorAll("svg text");

      expect(axisLabels.length).toBeGreaterThan(0);
      axisLabels.forEach((label) => {
        expect(label.getAttribute("data-dn-size")).toBe(size);
      });
    },
  );

  it("uses each SVG label's step-down Density font token", () => {
    const chartCss = readFileSync(
      "./src/react/charts/shared/Chart.css",
      "utf8",
    );

    expect(chartCss).toContain("font-size: var(--dn-size-step-down-font)");
  });

  it("uses a thinner shared line stroke for line and area charts", () => {
    const chartCss = readFileSync(
      "./src/react/charts/shared/Chart.css",
      "utf8",
    );

    expect(chartCss).toMatch(
      /\.dn-base-ui-chart-line\s*\{[^}]*stroke-width: 1\.5;/s,
    );
  });

  it("outlines the scrubber in the surrounding Density surface color", () => {
    const chartCss = readFileSync(
      "./src/react/charts/shared/Chart.css",
      "utf8",
    );

    expect(chartCss).toMatch(
      /\.dn-base-ui-chart-scrubber\s*\{[^}]*stroke: var\(--dn-color-depth-current, var\(--dn-color-depth-0\)\);/s,
    );
  });

  it("uses reduced-motion-safe chart animation timings", () => {
    const chartCss = readFileSync(
      "./src/react/charts/shared/Chart.css",
      "utf8",
    );

    expect(chartCss).toContain("prefers-reduced-motion: no-preference");
    expect(chartCss).toContain("draw-line 300ms ease-out");
    expect(chartCss).toContain("reveal-from-bottom 200ms ease-out");
    expect(chartCss).toContain("stroke-dasharray: 1");
    expect(chartCss).toContain("stroke-dashoffset: 1");
    expect(chartCss).toContain("transform-origin: center bottom");
  });

  it.each([false, true])(
    "keeps chart heading actions usable with a leading icon: %s",
    (leading) => {
      const onReport = vi.fn();
      render(
        <AreaChart
          aria-label="Revenue"
          data={cartesianData}
          title="Revenue"
          subtitle="Last seven days"
          childrenStart={
            leading ? <span aria-hidden="true">$</span> : undefined
          }
          childrenEnd={<button onClick={onReport}>View report</button>}
        />,
      );

      expect(screen.getByText("Last seven days")).toBeTruthy();
      fireEvent.click(screen.getByRole("button", { name: "View report" }));
      expect(onReport).toHaveBeenCalledOnce();
    },
  );

  it("renders vertical Stat values in tooltips for keyboard-focused marks", () => {
    render(<ScatterPlot aria-label="Scatter" data={cartesianData} />);
    fireEvent.focus(screen.getByLabelText("1: 2"));
    const tooltip = screen.getByRole("status");
    const stat = tooltip.querySelector("[data-dn-orientation]");
    const value = tooltip.querySelector("[data-dn-stat-value-group]");

    expect(tooltip.textContent).toContain("1");
    expect(tooltip.textContent).toContain("2");
    expect(stat?.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(value?.textContent).toBe("2");
    expect(value?.closest("[data-dn-stat-value-group]")).toBeTruthy();
  });

  it("keeps line chart data available through keyboard tooltips", () => {
    render(<LineChart aria-label="Line" data={cartesianData} />);
    fireEvent.focus(screen.getByLabelText("1: 2"));
    expect(screen.getByRole("status").textContent).toContain("2");
  });

  it("shows a loading spinner instead of chart marks until the frame has a positive width measurement", () => {
    class NeverMeasuresResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    Object.defineProperty(globalThis, "ResizeObserver", {
      configurable: true,
      value: NeverMeasuresResizeObserver,
    });

    const { container } = render(
      <LineChart aria-label="Line" data={cartesianData} />,
    );

    expect(container.querySelector("svg")).toBeNull();
    expect(screen.getByRole("status").getAttribute("aria-label")).toBe(
      "Loading chart",
    );
  });

  it("forces spark charts to the data-range y-axis regardless of the yDomain prop", () => {
    const sparkData = [
      { x: 1, y: 100 },
      { x: 2, y: 200 },
    ];
    const zeroSpark = render(
      <LineChart aria-label="Trend" data={sparkData} spark yDomain="zero" />,
    );
    const zeroPath = zeroSpark.container
      .querySelector(".dn-base-ui-chart-line")
      ?.getAttribute("d");
    zeroSpark.unmount();

    const dataSpark = render(
      <LineChart aria-label="Trend" data={sparkData} spark yDomain="data" />,
    );
    const dataPath = dataSpark.container
      .querySelector(".dn-base-ui-chart-line")
      ?.getAttribute("d");
    dataSpark.unmount();

    expect(zeroPath).toBe(dataPath);

    const nonSparkZero = render(
      <LineChart aria-label="Trend" data={sparkData} yDomain="zero" />,
    );
    const nonSparkZeroPath = nonSparkZero.container
      .querySelector(".dn-base-ui-chart-line")
      ?.getAttribute("d");

    expect(nonSparkZeroPath).not.toBe(dataPath);
  });

  it("keeps ChartAxis private for now", () => {
    expect(densityBaseUi).not.toHaveProperty("ChartAxis");
    expect(densityBaseUi).not.toHaveProperty("ChartAxes");
  });

  it("derives tick counts and categorical thinning from measured pixel space", () => {
    expect(getTickCount(64)).toBe(2);
    expect(getTickCount(640)).toBe(10);

    const domain = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
    expect(getCategoricalTickValues(domain, 64)).toEqual(["a", "j"]);
    expect(getCategoricalTickValues(domain, 640)).toEqual(domain);
  });

  it("increases vertical gridline count as measured width grows", () => {
    const countVerticalGridlines = (container: HTMLElement) =>
      Array.from(
        container.querySelectorAll<SVGLineElement>(".dn-base-ui-chart-grid"),
      ).filter((line) => line.getAttribute("x1") === line.getAttribute("x2"))
        .length;

    const narrow = render(<LineChart aria-label="Line" data={cartesianData} />);
    const narrowCount = countVerticalGridlines(narrow.container);
    narrow.unmount();

    observedChartWidth = 2000;
    const wide = render(<LineChart aria-label="Line" data={cartesianData} />);
    const wideCount = countVerticalGridlines(wide.container);

    expect(wideCount).toBeGreaterThan(narrowCount);
  });

  it("thins categorical x-axis labels while preserving the first and last", () => {
    const manyCategories = Array.from({ length: 20 }, (_, index) => ({
      label: `Category ${index}`,
      value: index + 1,
    }));
    observedChartWidth = 300;
    const { container } = render(
      <BarChart aria-label="Bar" data={manyCategories} />,
    );
    const axisLabels = Array.from(
      container.querySelectorAll(".dn-base-ui-chart-axes text"),
    ).filter((label) => label.textContent?.startsWith("Category"));

    expect(axisLabels.length).toBeLessThan(manyCategories.length);
    expect(axisLabels[0]?.textContent).toBe("Category 0");
    expect(axisLabels[axisLabels.length - 1]?.textContent).toBe("Category 19");
  });

  it("renders vertical gridlines for histograms even without x-axis labels", () => {
    const { container } = render(
      <Histogram aria-label="Histogram" data={[1, 2, 3, 4]} />,
    );
    const verticalGridlines = Array.from(
      container.querySelectorAll<SVGLineElement>(".dn-base-ui-chart-grid"),
    ).filter((line) => line.getAttribute("x1") === line.getAttribute("x2"));

    expect(verticalGridlines.length).toBeGreaterThan(0);
  });

  it("renders an explicit padding scope without changing plotted mark geometry", () => {
    const plain = render(<BarChart aria-label="Bar" data={valueData} />);
    const plainBars = Array.from(
      plain.container.querySelectorAll('[data-dn-chart-mark="bar"]'),
    ).map((bar) => bar.outerHTML);
    plain.unmount();

    const padded = render(
      <BarChart aria-label="Bar" data={valueData} padding="lg" />,
    );
    const paddedBars = Array.from(
      padded.container.querySelectorAll('[data-dn-chart-mark="bar"]'),
    ).map((bar) => bar.outerHTML);

    expect(
      padded.container
        .querySelector(".dn-base-ui-chart")
        ?.getAttribute("data-dn-padding"),
    ).toBe("lg");
    expect(paddedBars).toEqual(plainBars);
  });

  it("uses a private size-and-factor padding ratio for chart frames", () => {
    const chartCss = readFileSync(
      "./src/react/charts/shared/Chart.css",
      "utf8",
    );

    expect(chartCss).toMatch(
      /\.dn-base-ui-chart\s*\{[^}]*padding:\s*calc\(\s*var\(--dn-size-current-height\) \* 0\.25 \* var\(--dn-padding-factor\)\s*\*\s*var\(--dn-padding-scale\)\s*\);/s,
    );
  });

  it("renders a standalone ChartAxis for linear scales with grid and labels", () => {
    const { container } = render(
      <svg>
        <ChartAxis
          orientation="bottom"
          scale={{ kind: "linear", domain: [0, 100] }}
          length={200}
          crossLength={100}
        />
      </svg>,
    );

    expect(container.querySelector(".dn-base-ui-chart-axis")).toBeTruthy();
    expect(
      container.querySelectorAll(".dn-base-ui-chart-grid").length,
    ).toBeGreaterThan(0);
  });

  it("plots left ChartAxis values bottom-to-top so larger values land higher", () => {
    const { container } = render(
      <svg>
        <ChartAxis
          orientation="left"
          scale={{ kind: "linear", domain: [0, 100] }}
          length={200}
          crossLength={100}
        />
      </svg>,
    );
    const gridlines = Array.from(
      container.querySelectorAll<SVGLineElement>(".dn-base-ui-chart-grid"),
    );
    const yByTick = new Map(
      gridlines.map((line) => [
        Number(line.nextElementSibling?.textContent),
        Number(line.getAttribute("y1")),
      ]),
    );

    expect(yByTick.get(0)).toBeGreaterThan(yByTick.get(100) ?? 0);
  });

  it("hides ChartAxis grid and labels when disabled", () => {
    const { container } = render(
      <svg>
        <ChartAxis
          orientation="left"
          scale={{ kind: "linear", domain: [0, 100] }}
          length={200}
          crossLength={100}
          showGrid={false}
          showLabels={false}
        />
      </svg>,
    );

    expect(container.querySelector(".dn-base-ui-chart-grid")).toBeNull();
    expect(container.querySelector(".dn-base-ui-chart-axes text")).toBeNull();
  });

  it("thins ChartAxis band domains while preserving the first and last label", () => {
    const domain = Array.from({ length: 20 }, (_, index) => `Item ${index}`);
    const { container } = render(
      <svg>
        <ChartAxis
          orientation="bottom"
          scale={{ kind: "band", domain }}
          length={300}
          crossLength={100}
        />
      </svg>,
    );
    const labels = container.querySelectorAll("svg text");

    expect(labels.length).toBeLessThan(domain.length);
    expect(labels[0]?.textContent).toBe("Item 0");
    expect(labels[labels.length - 1]?.textContent).toBe("Item 19");
  });

  it("colors SVG chart elements in debug mode", () => {
    const debugCss = readFileSync("src/core/styles/debug.css", "utf8");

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

  it("renders pie chart slices", () => {
    const { container } = render(
      <PieChart aria-label="Pie" data={valueData} />,
    );
    expect(container.querySelector("path")?.getAttribute("d")).toContain("A");
    expect(
      container.querySelectorAll('[data-dn-chart-mark="pie"]'),
    ).toHaveLength(2);
  });

  it("fills the spark frame without outer padding", () => {
    const { container } = render(
      <PieChart aria-label="Pie" data={valueData} padding="lg" spark />,
    );

    expect(
      container
        .querySelector(".dn-base-ui-chart")
        ?.getAttribute("data-dn-padding"),
    ).toBe("lg");
    expect(container.querySelector("svg")?.getAttribute("height")).toBe("16");
    expect(
      container.querySelector('[data-dn-chart-mark="pie"]')?.getAttribute("d"),
    ).toContain("A");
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

  it("cycles five series colors for pie slices, ignoring the chart-wide color prop", () => {
    const { container } = render(
      <PieChart
        {...({ color: "negative" } as PieChartProps & { color: "negative" })}
        aria-label="Pie"
        data={Array.from({ length: 7 }, (_, index) => ({
          label: `Category ${index + 1}`,
          value: index + 1,
        }))}
      />,
    );
    const slices = container.querySelectorAll<SVGPathElement>(
      '[data-dn-chart-mark="pie"]',
    );

    expect(Array.from(slices, (slice) => slice.style.fill)).toEqual(
      [1, 2, 3, 4, 5, 1, 2].map(
        (slot) => `var(--dn-color-chart-series-${slot})`,
      ),
    );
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
