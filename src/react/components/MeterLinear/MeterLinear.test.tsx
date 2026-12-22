import * as React from "react";
import type { MeterRadialSize } from "../MeterRadial/MeterRadial";
import type { DensitySize } from "../../../core/index";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, expectTypeOf, it, vi } from "vitest";
import { MeterLinear } from "./MeterLinear";
import { MeterRadial } from "../MeterRadial/MeterRadial";

describe.each([
  ["MeterLinear", MeterLinear],
  ["MeterRadial", MeterRadial],
] as const)("%s", (_name, Component) => {
  it("uses the shared emphasis tiers without a separate appearance", () => {
    type Props = React.ComponentProps<typeof Component>;
    expectTypeOf<Props["emphasis"]>().toEqualTypeOf<
      "primary" | "secondary" | "tertiary" | undefined
    >();
    expectTypeOf<
      "appearance" extends keyof Props ? true : false
    >().toEqualTypeOf<false>();
  });

  it.each([
    ["chart-1", "--dn-color-chart-series-1"],
    ["chart-2", "--dn-color-chart-series-2"],
    ["chart-3", "--dn-color-chart-series-3"],
    ["chart-4", "--dn-color-chart-series-4"],
    ["chart-5", "--dn-color-chart-series-5"],
    ["positive", "--dn-color-chart-positive"],
    ["negative", "--dn-color-chart-negative"],
    ["neutral", "--dn-color-chart-label"],
    ["red", "--dn-color-red"],
    ["blue", "--dn-color-blue"],
    ["purple", "--dn-color-purple"],
    ["green", "--dn-color-green"],
    ["yellow", "--dn-color-yellow"],
    ["success", "--dn-color-success"],
    ["warning", "--dn-color-warning"],
    ["destructive", "--dn-color-destructive"],
  ] as const)("uses the theme token for scalar color %s", (color, token) => {
    const { rerender } = render(
      <Component
        aria-label="Reading"
        color={color}
        segments={4}
        value={62.5}
      />,
    );
    const fills = document.querySelectorAll<HTMLElement | SVGElement>(
      "[data-dn-meter-fill]",
    );
    expect(fills).toHaveLength(3);
    for (const fill of fills) {
      expect(fill.style.background || fill.style.stroke).toBe(`var(${token})`);
    }
    expect(screen.getByRole("meter").hasAttribute("color")).toBe(false);

    rerender(<Component aria-label="Reading" value={62.5} />);
    const fill = document.querySelector<HTMLElement | SVGElement>(
      "[data-dn-meter-fill]",
    )!;
    expect(fill.style.background || fill.style.stroke).toBe("");
  });

  it("cycles five series colors for stacked quantities", () => {
    const { container } = render(
      <Component
        aria-label="Storage"
        items={Array.from({ length: 7 }, (_, index) => ({
          label: `Category ${index + 1}`,
          value: 10,
        }))}
      />,
    );
    const fills = container.querySelectorAll<HTMLElement | SVGElement>(
      "[data-dn-meter-fill]",
    );

    expect(
      Array.from(fills, (fill) => fill.style.background || fill.style.stroke),
    ).toEqual(
      [1, 2, 3, 4, 5, 1, 2].map(
        (slot) => `var(--dn-color-chart-series-${slot})`,
      ),
    );
  });

  it("exposes an accessible bounded reading and external visible label", () => {
    render(<Component label="Storage" showValue value={64} />);
    const meter = screen.getByRole("meter", { name: "Storage" });
    expect(meter.getAttribute("aria-valuenow")).toBe("64");
    expect(meter.getAttribute("aria-valuemin")).toBe("0");
    expect(meter.getAttribute("aria-valuemax")).toBe("100");
    expect(meter.getAttribute("aria-valuetext")).toBe("64%");
    expect(screen.getByText("64%").closest('[role="meter"]')).toBeNull();
    expect(
      meter
        .querySelector("svg, [data-dn-meter-track]")
        ?.getAttribute("aria-hidden"),
    ).toBe("true");
  });

  it("preserves the raw overflowing reading while bounding the accessible range", () => {
    render(<Component aria-label="Capacity" showValue value={120} />);
    const meter = screen.getByRole("meter", { name: "Capacity" });
    expect(meter.getAttribute("aria-valuenow")).toBe("100");
    expect(meter.getAttribute("aria-valuetext")).toBe("120%");
    expect(screen.getByText("120%")).toBeTruthy();
  });

  it("keeps visible value opt-in and supports valueText as the accessible reading", () => {
    const { rerender } = render(
      <Component aria-label="Capacity" value={120} />,
    );
    expect(screen.queryByText("120%")).toBeNull();
    rerender(
      <Component aria-label="Capacity" value={120} valueText="120 GB" />,
    );
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toBe(
      "120 GB",
    );
    expect(screen.queryByText("120 GB")).toBeNull();
  });

  it("formats actual readings with explicit units and a nonzero minimum", () => {
    render(
      <Component
        aria-label="Temperature"
        format={{ style: "unit", unit: "celsius" }}
        locale="en-US"
        min={10}
        max={30}
        showValue
        value={35}
      />,
    );
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("30");
    expect(screen.getByText("35°C")).toBeTruthy();
  });

  it("uses valueText for visible text and preserves explicit accessible text", () => {
    render(
      <Component
        aria-label="Capacity"
        aria-valuetext="Over maximum capacity"
        showValue
        value={120}
        valueText="120 GB"
      />,
    );
    expect(screen.getByText("120 GB")).toBeTruthy();
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toBe(
      "Over maximum capacity",
    );
  });

  it("passes the actual reading and its formatted text to getAriaValueText", () => {
    const getAriaValueText = vi.fn(
      (formatted: string, value: number) => `${formatted}, ${value} units`,
    );
    render(
      <Component
        aria-label="Capacity"
        getAriaValueText={getAriaValueText}
        value={120}
      />,
    );
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toBe(
      "120%, 120 units",
    );
    expect(getAriaValueText).toHaveBeenCalledWith("120%", 120);
  });

  it("totals stacked quantities and preserves caller descriptions", () => {
    render(
      <Component
        aria-label="Storage"
        aria-describedby="extra"
        items={[
          { label: "Apps", value: 30 },
          { label: "Documents", value: 20 },
        ]}
        showValue
      />,
    );
    const meter = screen.getByRole("meter");
    expect(meter.getAttribute("aria-valuenow")).toBe("50");
    expect(screen.getByText("50%")).toBeTruthy();
    expect(meter.getAttribute("aria-describedby")).toBe("extra");
  });

  it("keeps overflowing stack proportions and ignores invalid quantities", () => {
    render(
      <Component
        aria-label="Storage"
        items={[
          { label: "Apps", value: 90 },
          { label: "Documents", value: 30 },
          { label: "Invalid", value: -4 },
          { label: "Missing", value: NaN },
          { label: "Unbounded", value: Infinity },
        ]}
        showValue
      />,
    );
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("100");
    expect(screen.getByText("120%")).toBeTruthy();
    const fills = document.querySelectorAll("[data-dn-meter-fill]");
    expect(fills).toHaveLength(2);
    expect(fills[0].getAttribute("data-dn-meter-amount")).toBe("75");
    expect(fills[1].getAttribute("data-dn-meter-amount")).toBe("25");
  });

  it("forwards its ref and native props to the semantic element", () => {
    const ref = React.createRef<HTMLDivElement>();
    const onClick = vi.fn();
    render(
      <Component
        aria-label="Storage"
        id="storage-meter"
        onClick={onClick}
        ref={ref}
        value={25}
      />,
    );
    expect(ref.current).toBe(screen.getByRole("meter"));
    expect(ref.current?.id).toBe("storage-meter");
    fireEvent.click(ref.current!);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("handles zero, minimum, maximum, and empty stacks without invalid geometry", () => {
    const { rerender } = render(
      <Component
        aria-label="Reading"
        min={10}
        max={50}
        value={10}
        segments={4}
      />,
    );
    expect(document.querySelectorAll("[data-dn-meter-fill]")).toHaveLength(0);
    rerender(
      <Component
        aria-label="Reading"
        min={10}
        max={50}
        value={50}
        segments={4}
      />,
    );
    expect(document.querySelectorAll("[data-dn-meter-fill]")).toHaveLength(4);
    rerender(<Component aria-label="Reading" items={[]} />);
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("0");
    expect(document.querySelectorAll("[data-dn-meter-fill]")).toHaveLength(0);
  });
});

describe("linear geometry", () => {
  it.each(["horizontal", "vertical"] as const)(
    "rounds only individual blocks on a segmented %s meter",
    (orientation) => {
      const { rerender } = render(
        <MeterLinear aria-label="Level" orientation={orientation} value={60} />,
      );
      const track = screen
        .getByRole("meter")
        .querySelector("[data-dn-meter-track]")!;
      expect(track.getAttribute("data-dn-radius")).toBe("sm");

      for (const props of [
        {},
        { thresholds: [{ from: 0, color: "green" }] },
      ] as const) {
        rerender(
          <MeterLinear
            aria-label="Level"
            orientation={orientation}
            value={60}
            segments={3}
            {...props}
          />,
        );
        expect(track.hasAttribute("data-dn-radius")).toBe(false);
        expect(
          Array.from(track.children, (block) =>
            block.getAttribute("data-dn-radius"),
          ),
        ).toEqual(["sm", "sm", "sm"]);
      }
    },
  );

  it("separates stacked categories without a leading separator after zero items", () => {
    render(
      <MeterLinear
        aria-label="Reading"
        items={[
          { label: "Empty", value: 0 },
          { label: "First", value: 10 },
          { label: "Invalid", value: NaN },
          { label: "Tiny", value: 0.01 },
          { label: "Last", value: 40 },
        ]}
      />,
    );
    const fills = document.querySelectorAll("[data-dn-meter-fill]");
    expect(fills).toHaveLength(3);
    expect(fills[0].hasAttribute("data-dn-meter-separated")).toBe(false);
    expect(fills[1].hasAttribute("data-dn-meter-separated")).toBe(true);
    expect(fills[2].hasAttribute("data-dn-meter-separated")).toBe(true);
    expect(Number(fills[1].getAttribute("data-dn-meter-amount"))).toBeCloseTo(
      0.01,
    );
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe(
      "50.01",
    );
  });
  it("uses logical inline placement within inherited RTL", () => {
    render(
      <div dir="rtl">
        <MeterLinear aria-label="Reading" value={25} />
      </div>,
    );
    const fill = document.querySelector<HTMLElement>("[data-dn-meter-fill]")!;
    expect(fill.style.inlineSize).toBe("25%");
    expect(fill.style.insetInlineStart).toBe("0%");
    expect(fill.style.left).toBe("");
    expect(fill.closest('[dir="rtl"]')).toBeTruthy();
  });
  it("fills only the proportional part of the final block", () => {
    render(<MeterLinear aria-label="Reading" segments={4} value={62.5} />);
    const fills = document.querySelectorAll<HTMLElement>(
      "[data-dn-meter-fill]",
    );
    expect(fills).toHaveLength(3);
    expect(fills[2].style.inlineSize).toBe("50%");
  });

  it("supports a vertical track and inherited RTL without changing the reading", () => {
    render(
      <div dir="rtl">
        <MeterLinear
          aria-label="Reading"
          orientation="vertical"
          style={{ height: 160 }}
          value={25}
        />
      </div>,
    );
    expect(
      document.querySelector('[data-dn-meter-orientation="vertical"]'),
    ).toBeTruthy();
    expect(
      document.querySelector<HTMLElement>("[data-dn-meter-fill]")?.style
        .blockSize,
    ).toBe("25%");
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("25");
  });
});

describe("radial geometry", () => {
  it("closes the stacked seam when percentage arithmetic accumulates rounding error", () => {
    render(
      <MeterRadial
        aria-label="Reading"
        max={26}
        items={Array.from({ length: 26 }, (_, index) => ({
          label: `Part ${index + 1}`,
          value: 1,
        }))}
      />,
    );
    expect(document.querySelectorAll("[data-dn-meter-fill]")).toHaveLength(26);
    expect(
      document.querySelector("[data-dn-meter-fill]")?.getAttribute("d"),
    ).toMatch(/^M 50\.87262 0\.007615 /);
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("26");
  });
  it("separates stacked arcs, keeps tiny categories visible, and closes a full stack seam", () => {
    const { rerender } = render(
      <MeterRadial
        aria-label="Reading"
        items={[
          { label: "First", value: 50 },
          { label: "Last", value: 50 },
        ]}
      />,
    );
    const fullFills = document.querySelectorAll("[data-dn-meter-fill]");
    expect(fullFills[0].getAttribute("d")).toMatch(/^M 50\.87262 0\.007615 /);
    expect(fullFills[1].getAttribute("d")).toMatch(/^M 49\.12738 99\.992385 /);
    rerender(
      <MeterRadial
        aria-label="Reading"
        items={[
          { label: "Zero", value: 0 },
          { label: "First", value: 10 },
          { label: "Tiny", value: 0.01 },
          { label: "Last", value: 40 },
        ]}
      />,
    );
    const fills = document.querySelectorAll("[data-dn-meter-fill]");
    expect(fills).toHaveLength(3);
    expect(fills[0].getAttribute("d")).toMatch(/^M 50 0 /);
    expect(fills[1].getAttribute("d")).not.toBe("");
    expect(fills[1].getAttribute("d")).toContain(" A 50 50 0 0 1 ");
  });

  it("partially fills the final radial segment", () => {
    render(<MeterRadial aria-label="Reading" value={62.5} segments={4} />);
    const fills = document.querySelectorAll("[data-dn-meter-fill]");
    expect(fills).toHaveLength(3);
    expect(fills[2].getAttribute("data-dn-meter-amount")).toBe("50");
    expect(fills[2].getAttribute("d")).not.toBe(
      document.querySelectorAll("[data-dn-meter-track]")[2].getAttribute("d"),
    );
  });
  it("renders a full ring and symmetric clockwise partial arcs", () => {
    const { rerender } = render(
      <MeterRadial aria-label="Reading" value={100} />,
    );
    const ring = document.querySelector("[data-dn-meter-fill]")!;
    expect(ring.getAttribute("d")?.match(/ A /g)).toHaveLength(2);
    rerender(<MeterRadial aria-label="Reading" sweepAngle={180} value={50} />);
    expect(
      document.querySelector("[data-dn-meter-track]")?.getAttribute("d"),
    ).toBe("M 0 50 A 50 50 0 0 1 100 50");
    expect(
      document.querySelector("[data-dn-meter-fill]")?.getAttribute("d"),
    ).toBe("M 0 50 A 50 50 0 0 1 50 0");
    rerender(<MeterRadial aria-label="Reading" sweepAngle={240} value={50} />);
    expect(
      document.querySelector("[data-dn-meter-track]")?.getAttribute("d"),
    ).toBe("M 6.69873 75 A 50 50 0 1 1 93.30127 75");
  });

  it("keeps arbitrary center content outside meter semantics and replaces the default value", () => {
    render(
      <MeterRadial aria-label="Reading" showValue value={40}>
        <h3>Storage details</h3>
      </MeterRadial>,
    );
    const heading = screen.getByRole("heading", { name: "Storage details" });
    expect(heading.closest('[role="meter"]')).toBeNull();
    expect(heading.closest('[aria-hidden="true"]')).toBeNull();
    expect(screen.queryByText("40%")).toBeNull();
  });
});

describe("radial sizes", () => {
  it("retains standard linear sizes and adds tiny radial sizes", () => {
    expectTypeOf<
      React.ComponentProps<typeof MeterLinear>["size"]
    >().toEqualTypeOf<DensitySize | undefined>();
    expectTypeOf<MeterRadialSize>().toEqualTypeOf<
      DensitySize | "3xs" | "4xs" | "5xs"
    >();
  });

  it.each(["3xs", "4xs", "5xs", "2xs", "md", "3xl"] as const)(
    "keeps the %s size separate from thickness and reading",
    (size) => {
      const { rerender } = render(
        <MeterRadial
          aria-label="Context"
          size={size}
          thickness="lg"
          value={42}
        />,
      );
      const root = () =>
        document.querySelector<HTMLElement>(".dn-base-ui-radial-meter")!;
      const path = () =>
        root().querySelector("[data-dn-meter-fill]")!.getAttribute("d");
      const initialPath = path();
      expect(root().dataset.dnSize).toBe(size);
      expect(root().dataset.dnThickness).toBe("lg");
      expect(root().querySelector("svg")!.getAttribute("viewBox")).toBe(
        "0 0 100 100",
      );
      rerender(
        <MeterRadial
          aria-label="Context"
          size={size}
          thickness="sm"
          value={42}
        />,
      );
      expect(path()).toBe(initialPath);
      expect(root().dataset.dnSize).toBe(size);
      expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe(
        "42",
      );
    },
  );
});

describe("linear color thresholds", () => {
  const thresholds = [
    { from: 0, color: "green" },
    { from: 75, color: "yellow" },
    { from: 95, color: "red" },
  ] as const;

  function fills() {
    return Array.from(
      document.querySelectorAll<HTMLElement>("[data-dn-meter-fill]"),
      (fill) => fill.style,
    );
  }

  it("excludes solid colors and stacked readings", () => {
    type Props = React.ComponentProps<typeof MeterLinear>;
    expectTypeOf<{
      value: number;
      thresholds: typeof thresholds;
      color: "green";
    }>().not.toMatchTypeOf<Props>();
    expectTypeOf<{
      items: [];
      thresholds: typeof thresholds;
    }>().not.toMatchTypeOf<Props>();
  });

  it.each([
    [-1, []],
    [30, [30]],
    [75, [75]],
    [80, [75, 5]],
    [95, [75, 20]],
    [98, [75, 20, 3]],
    [120, [75, 20, 5]],
  ] as const)("reveals fixed bands at %s", (value, amounts) => {
    render(
      <MeterLinear aria-label="Level" thresholds={thresholds} value={value} />,
    );
    expect(
      fills().map((style) => [
        style.inlineSize,
        style.insetInlineStart,
        style.background,
      ]),
    ).toEqual(
      amounts.map((amount, index) => [
        amount + "%",
        thresholds[index].from + "%",
        "var(--dn-color-" + thresholds[index].color + ")",
      ]),
    );
  });

  it("splits vertical bands across blocks in the meter's own units", () => {
    render(
      <MeterLinear
        aria-label="Level"
        min={-10}
        max={10}
        value={5}
        segments={2}
        orientation="vertical"
        thresholds={[
          { from: -10, color: "green" },
          { from: -5, color: "yellow" },
        ]}
      />,
    );
    expect(
      fills().map((style) => [
        style.blockSize,
        style.insetBlockEnd,
        style.background,
      ]),
    ).toEqual([
      ["50%", "0%", "var(--dn-color-green)"],
      ["50%", "50%", "var(--dn-color-yellow)"],
      ["50%", "0%", "var(--dn-color-yellow)"],
    ]);
    expect(document.querySelector("[data-dn-meter-segmented]")).toBeTruthy();
    expect(document.querySelector("[data-dn-meter-separated]")).toBeNull();
  });

  it.each(
    [[], [1], [0, 0], [0, 80, 70], [0, NaN], [0, Infinity], [0, 101]].map(
      (bounds) => ({ bounds }),
    ),
  )(
    "retains solid segmented readings for invalid bounds $bounds",
    ({ bounds }) => {
      render(
        <MeterLinear
          aria-label="Level"
          value={75}
          segments={2}
          thresholds={bounds.map((from) => ({ from, color: "red" }))}
        />,
      );
      expect(
        fills().map((style) => [style.inlineSize, style.background]),
      ).toEqual([
        ["100%", ""],
        ["50%", ""],
      ]);
      expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe(
        "75",
      );
    },
  );
});
