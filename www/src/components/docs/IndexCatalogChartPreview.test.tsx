// @vitest-environment jsdom
// cspell:ignore unstub
import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { IndexCatalogChartPreview } from "./IndexCatalogChartPreview";

class TestResizeObserver {
  constructor(private readonly resize: ResizeObserverCallback) {}

  observe() {
    this.resize(
      [{ contentRect: { width: 160 } } as ResizeObserverEntry],
      this as unknown as ResizeObserver,
    );
  }

  disconnect() {}
}

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", TestResizeObserver);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("index chart previews", () => {
  it.each([
    ["bar-chart", "bar"],
    ["scatter-plot", "scatter"],
  ] as const)("shows sixty distinct samples in %s", (chart, mark) => {
    const { container } = render(<IndexCatalogChartPreview chart={chart} />);
    const samples = container.querySelectorAll(
      `[data-dn-chart-mark="${mark}"]`,
    );

    expect(samples).toHaveLength(60);
    expect(
      new Set(
        Array.from(samples, (sample) => sample.getAttribute("aria-label")),
      ).size,
    ).toBe(60);
  });

  it("shows 240 build durations across eighteen histogram bars", () => {
    const { container } = render(
      <IndexCatalogChartPreview chart="histogram" />,
    );
    const bars = container.querySelectorAll('[data-dn-chart-mark="histogram"]');

    expect(bars).toHaveLength(18);
    expect(
      Array.from(bars).reduce((sum, bar) => {
        const count = bar.getAttribute("aria-label")?.split(": ")[1];
        return sum + Number(count);
      }, 0),
    ).toBe(240);
  });

  it.each(["area-chart", "line-chart"] as const)(
    "shows the %s spark scrubber at the latest point",
    (chart) => {
      const { container } = render(<IndexCatalogChartPreview chart={chart} />);
      const spark = container.querySelector("[data-dn-chart-spark]");
      const scrubber = spark?.querySelector(".dn-base-ui-chart-scrubber");
      const latest = Array.from(
        spark?.querySelectorAll("[data-dn-chart-mark]") ?? [],
      ).at(-1);

      expect(scrubber).toBeInstanceOf(SVGElement);
      expect(scrubber?.getAttribute("cx")).toBe(latest?.getAttribute("cx"));
      expect(scrubber?.getAttribute("cy")).toBe(latest?.getAttribute("cy"));
    },
  );
});
