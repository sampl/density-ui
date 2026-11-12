import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { setDensityDebugMode, Stat } from "../../index";

describe("Stat", () => {
  it("colors neutral and semantic values and units in debug mode", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Stat/Stat.css",
      "utf8",
    );
    document.head.append(style);

    try {
      render(
        <>
          <Stat value="8" unit="ms" />
          <Stat color="warning" value="2" unit="requests" />
        </>,
      );
      const elements = ["8", "ms", "2", "requests"].map((text) =>
        screen.getByText(text),
      );
      const colors = () =>
        elements.map((element) => getComputedStyle(element).color);
      const normal = colors();

      setDensityDebugMode(true);
      expect(colors()).toEqual(elements.map(() => "var(--dn-color-debug)"));

      setDensityDebugMode(false);
      expect(colors()).toEqual(normal);
    } finally {
      setDensityDebugMode(false);
      style.remove();
    }
  });

  it("applies density size to label, value, and unit", () => {
    render(<Stat label="Revenue" unit="USD" value="$42k" size="xl" />);

    expect(screen.getByText("Revenue").hasAttribute("data-dn-size")).toBe(
      false,
    );
    expect(
      screen.getByText("Revenue").classList.contains("dn-base-ui-stat-label"),
    ).toBe(true);
    expect(
      screen.getByText("$42k").classList.contains("dn-base-ui-stat-value"),
    ).toBe(true);
    expect(
      screen.getByText("USD").classList.contains("dn-base-ui-stat-unit"),
    ).toBe(true);
    expect(screen.getByText("$42k").hasAttribute("data-dn-size")).toBe(false);
    expect(screen.getByText("USD").hasAttribute("data-dn-size")).toBe(false);
  });

  it("stacks vertical labels while keeping value and unit grouped", () => {
    render(
      <Stat label="Latency" orientation="vertical" unit="ms" value="15" />,
    );

    const stat = screen
      .getByText("Latency")
      .closest<HTMLElement>("[data-dn-orientation]");
    const value = screen.getByText("15");
    const unit = screen.getByText("ms");
    const valueGroup = value.closest<HTMLElement>("[data-dn-stat-value-group]");

    expect(stat?.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(stat?.style.flexDirection).toBe("column");
    expect(valueGroup).toBeTruthy();
    expect(valueGroup).toBe(unit.closest("[data-dn-stat-value-group]"));
    expect(valueGroup?.style.alignItems).toBe("baseline");
    expect(valueGroup?.style.whiteSpace).toBe("nowrap");
  });

  it("gives the horizontal label more space than the value and unit", () => {
    render(<Stat label="Latency" unit="ms" value="15" />);

    const stat = screen
      .getByText("Latency")
      .closest<HTMLElement>("[data-dn-orientation]");
    const valueGroup = screen
      .getByText("15")
      .closest<HTMLElement>("[data-dn-stat-value-group]");

    expect(stat?.style.gap).toBe("calc(var(--dn-size-current-gap) * 0.75)");
    expect(valueGroup?.style.gap).toBe(
      "calc(var(--dn-size-current-gap) * 0.5)",
    );
  });

  it("keeps vertical labels small when the stat value is large", () => {
    render(
      <Stat label="Revenue" orientation="vertical" size="3xl" value="$42k" />,
    );

    expect(screen.getByText("Revenue").getAttribute("data-dn-size")).toBe("sm");
    expect(screen.getByText("$42k").hasAttribute("data-dn-size")).toBe(false);
  });

  it("uses secondary emphasis for labels while values keep the Stat emphasis", () => {
    render(<Stat emphasis="primary" label="Revenue" unit="USD" value="$42k" />);

    const label = screen.getByText("Revenue");
    const value = screen.getByText("$42k");
    const unit = screen.getByText("USD");

    expect(label.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(value.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(unit.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(value.style.color).toBe("");
  });

  it("renders semantic status color on the stat root", () => {
    render(<Stat color="warning" label="Latency" value="High" />);

    expect(
      screen
        .getByText("Latency")
        .closest<HTMLElement>("[data-dn-color]")
        ?.getAttribute("data-dn-color"),
    ).toBe("warning");
  });

  it("only renders the value in the monospace typeface when requested", () => {
    const { rerender } = render(<Stat label="Revenue" value="$42k" />);
    expect(screen.getByText("$42k").hasAttribute("data-dn-font-family")).toBe(
      false,
    );

    rerender(<Stat label="Revenue" monospace value="$42k" />);
    expect(screen.getByText("$42k").getAttribute("data-dn-font-family")).toBe(
      "mono",
    );
  });

  it("selects the value's font family while keeping tabular digits", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Stat/Stat.css",
      "utf8",
    );
    document.head.append(style);

    try {
      const { rerender } = render(
        <Stat fontFamily="mono" label="Latency" unit="ms" value="17" />,
      );
      const value = screen.getByText("17");

      expect(value.getAttribute("data-dn-font-family")).toBe("mono");
      expect(getComputedStyle(value).fontFamily).toBe(
        "var(--dn-font-family-mono)",
      );
      for (const text of ["Latency", "ms"]) {
        expect(getComputedStyle(screen.getByText(text)).fontFamily).toBe(
          "var(--dn-font-family)",
        );
      }

      rerender(
        <Stat
          fontFamily="default"
          monospace
          label="Latency"
          unit="ms"
          value="17"
        />,
      );

      expect(value.getAttribute("data-dn-font-family")).toBe("default");
      expect(getComputedStyle(value).fontFamily).toBe("var(--dn-font-family)");
      expect(
        getComputedStyle(value).getPropertyValue("font-variant-numeric"),
      ).toBe("tabular-nums");
    } finally {
      style.remove();
    }
  });

  it("renders numeric values immediately and preserves rounding by default", () => {
    const { container } = render(<Stat value={42.6} />);
    expect(container.textContent).toBe("43");
  });

  it("shows numeric updates immediately until animationKey changes", () => {
    const { container, rerender } = render(
      <Stat animate animationKey={0} value={42} />,
    );
    expect(container.textContent).toBe("0");

    rerender(<Stat animate animationKey={0} value={75} />);
    expect(container.textContent).toBe("75");

    rerender(<Stat animate animationKey={1} value={75} />);
    expect(container.textContent).toBe("0");

    rerender(<Stat animate={false} animationKey={1} value={75} />);
    expect(container.textContent).toBe("75");
    expect(container.firstElementChild?.hasAttribute("animate")).toBe(false);
    expect(container.firstElementChild?.hasAttribute("animationKey")).toBe(
      false,
    );
  });

  it("forwards animationKey only to numeric values", () => {
    const { container, rerender } = render(
      <Stat animate animationKey={0} value={42} />,
    );

    expect(container.textContent).toBe("0");

    rerender(<Stat animate animationKey={1} value={42} />);

    expect(container.textContent).toBe("0");

    rerender(<Stat animate animationKey={2} value="$42" />);

    expect(container.textContent).toBe("$42");
  });
});
