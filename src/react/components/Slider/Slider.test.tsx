import { describe, expect, expectTypeOf, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { Slider, type SliderEmphasis, type SliderProps } from "../../index";
import userEvent from "@testing-library/user-event";

it("exposes controlled emphasis without changing range keyboard interaction", async () => {
  expectTypeOf<SliderProps["emphasis"]>().toEqualTypeOf<
    SliderEmphasis | undefined
  >();
  const user = userEvent.setup();
  const onValueChange = vi.fn();
  render(
    <Slider
      label="Zoom"
      emphasis="tertiary"
      value={50}
      min={0}
      max={100}
      onValueChange={onValueChange}
    />,
  );
  const slider = screen.getByRole("slider", { name: "Zoom" });
  expect(
    slider.closest(".dn-base-ui-slider")?.getAttribute("data-dn-emphasis"),
  ).toBe("tertiary");
  slider.focus();
  await user.keyboard("{ArrowRight}");
  expect(onValueChange).toHaveBeenCalledWith(51, expect.anything());
});

it.each([
  [undefined, "rgb(10, 20, 30)"],
  ["primary", "rgb(10, 20, 30)"],
  ["secondary", "rgb(40, 50, 60)"],
  ["tertiary", "rgb(70, 80, 90)"],
] as const)(
  "keeps %s thumb and fill colors through hover and disabled states",
  (emphasis, color) => {
    const style = document.createElement("style");
    // Supply concrete palette colors and a hover marker because jsdom does not resolve theme variables or pointer pseudo-classes.
    style.textContent = readFileSync(
      "./src/react/components/Slider/Slider.css",
      "utf8",
    )
      .replace(
        /var\(\s*--dn-color-current-foreground,\s*var\(--dn-color-text-current,\s*var\(--dn-color-text\)\)\s*\)/g,
        color,
      )
      .replaceAll("var(--dn-color-border-strong)", "rgb(70, 80, 90)")
      .replaceAll("var(--dn-color-item)", "rgb(100, 110, 120)")
      .replaceAll("var(--dn-color-focus)", "rgb(130, 140, 150)")
      .replaceAll("var(--dn-color-focus-shadow)", "rgb(160, 170, 180)")
      .replaceAll("var(--dn-color-debug)", "rgb(190, 200, 210)")
      .replaceAll(":hover", "[data-test-hover]")
      .replaceAll(":focus-visible", "[data-test-focus]");
    document.head.append(style);
    try {
      const { container, rerender } = render(
        <Slider
          aria-label="Range"
          emphasis={emphasis}
          value={50}
          onValueChange={() => {}}
        />,
      );
      const thumb = container.querySelector<HTMLElement>(
        ".dn-base-ui-slider-thumb",
      )!;
      const fill = container.querySelector<HTMLElement>(
        ".dn-base-ui-slider-indicator",
      )!;
      const track = container.querySelector<HTMLElement>(
        ".dn-base-ui-slider-track",
      )!;
      expect(getComputedStyle(thumb).backgroundColor).toBe(color);
      expect(getComputedStyle(fill).backgroundColor).toBe(color);
      expect(getComputedStyle(track).backgroundColor).toBe(
        "rgb(100, 110, 120)",
      );
      expect(
        thumb.closest(".dn-base-ui-slider")?.getAttribute("data-dn-emphasis"),
      ).toBe(emphasis ?? null);
      thumb.setAttribute("data-test-hover", "");
      expect(getComputedStyle(thumb).backgroundColor).toBe(color);
      thumb.setAttribute("data-test-focus", "");
      expect(getComputedStyle(thumb).boxShadow).toContain("rgb(130, 140, 150)");
      rerender(
        <Slider aria-label="Range" emphasis={emphasis} value={50} disabled />,
      );
      expect(getComputedStyle(thumb).backgroundColor).toBe("rgb(70, 80, 90)");
      expect(getComputedStyle(fill).backgroundColor).toBe("rgb(70, 80, 90)");
      container.setAttribute("data-dn-debug-mode", "");
      expect(getComputedStyle(fill).backgroundColor).toBe("rgb(190, 200, 210)");
    } finally {
      style.remove();
    }
  },
);

describe("Slider", () => {
  it("renders Slider label, value, and styled anatomy", () => {
    render(
      <Slider
        size="lg"
        label="Zoom"
        max={100}
        min={0}
        showValue
        value={55}
        onValueChange={() => {}}
      />,
    );

    const slider = screen.getByRole("slider", { name: "Zoom" });
    const root = slider.closest(".dn-base-ui-slider");

    expect(root?.getAttribute("data-dn-size")).toBe("lg");
    expect(root?.querySelector(".dn-base-ui-slider-value")).toBeTruthy();
    expect(root?.querySelector(".dn-base-ui-slider-track")).toBeTruthy();
    expect(root?.querySelector(".dn-base-ui-slider-indicator")).toBeTruthy();
    expect(root?.querySelector(".dn-base-ui-slider-thumb")).toBeTruthy();
  });

  it("renders vertical controls with vertical anatomy", () => {
    render(
      <Slider
        label="Volume"
        orientation="vertical"
        radius="none"
        value={55}
        onValueChange={() => {}}
      />,
    );

    const slider = screen.getByRole("slider", { name: "Volume" });
    const root = slider.closest(".dn-base-ui-slider");

    expect(slider.getAttribute("aria-orientation")).toBe("vertical");
    expect(root?.getAttribute("data-orientation")).toBe("vertical");
    expect(
      root
        ?.querySelector(".dn-base-ui-slider-control")
        ?.getAttribute("data-orientation"),
    ).toBe("vertical");
    expect(
      root
        ?.querySelector(".dn-base-ui-slider-track")
        ?.getAttribute("data-orientation"),
    ).toBe("vertical");
  });

  it.each(["horizontal", "vertical"] as const)(
    "keeps the %s rail, thumb, and value when the fill is hidden",
    (orientation) => {
      render(
        <Slider
          label="Zoom"
          orientation={orientation}
          showFill={false}
          emphasis="tertiary"
          value={50}
          onValueChange={() => {}}
        />,
      );

      const slider = screen.getByRole("slider", { name: "Zoom" });
      const root = slider.closest(".dn-base-ui-slider");

      expect(slider.getAttribute("value")).toBe("50");
      expect(root?.querySelector(".dn-base-ui-slider-track")).toBeTruthy();
      expect(root?.querySelector(".dn-base-ui-slider-thumb")).toBeTruthy();
      expect(root?.querySelector(".dn-base-ui-slider-indicator")).toBeNull();
    },
  );
});

it("keeps the thumb visible above a contrasting rail", () => {
  const sliderStyles = readFileSync(
    "./src/react/components/Slider/Slider.css",
    "utf8",
  );

  expect(sliderStyles).toMatch(
    /\.dn-base-ui-slider-track\s*\{[^}]*overflow:\s*visible/s,
  );
  expect(sliderStyles).toContain("background: var(--dn-color-item)");
});

it("uses tall, narrow rail geometry for vertical sliders", () => {
  const sliderStyles = readFileSync(
    "./src/react/components/Slider/Slider.css",
    "utf8",
  );

  expect(sliderStyles).toMatch(
    /\.dn-base-ui-slider-track\s*\{[^}]*width:\s*100%;[^}]*height:\s*max\(0\.125rem,\s*calc\(var\(--dn-size-current-height\)\s*\*\s*0\.12\)\)/s,
  );
  expect(sliderStyles).toMatch(
    /\.dn-base-ui-slider\[data-orientation="vertical"\]\s*\{[^}]*width:\s*fit-content;[^}]*height:\s*100%/s,
  );
  expect(sliderStyles).toMatch(
    /\.dn-base-ui-slider\[data-orientation="vertical"\]\s+\.dn-base-ui-slider-control\s*\{[^}]*width:\s*var\(--dn-size-current-height\);[^}]*height:\s*100%/s,
  );
  expect(sliderStyles).toMatch(
    /\.dn-base-ui-slider\[data-orientation="vertical"\]\s+\.dn-base-ui-slider-track\s*\{[^}]*width:\s*max\(0\.125rem,\s*calc\(var\(--dn-size-current-height\)\s*\*\s*0\.12\)\);[^}]*height:\s*100%/s,
  );
});

describe("Slider radius", () => {
  it("defaults to md rounding", () => {
    const { container } = render(<Slider aria-label="Radius" />);
    for (const part of container.querySelectorAll("[data-dn-radius]")) {
      expect(part.getAttribute("data-dn-radius")).toBe("md");
    }
    expect(container.querySelectorAll("[data-dn-radius]")).toHaveLength(2);
  });

  it.each([
    "none",
    "2xs",
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
    "2xl",
    "3xl",
    "full",
  ] as const)("applies %s rounding to both parts", (radius) => {
    const { container } = render(
      <Slider radius={radius} aria-label="Radius" />,
    );
    const track = container.querySelector<HTMLElement>(
      ".dn-base-ui-slider-track",
    );
    expect(track?.style.getPropertyValue("--dn-slider-radius")).toBe(
      radius === "none" ? "0px" : `var(--dn-radius-${radius})`,
    );
    for (const part of container.querySelectorAll("[data-dn-radius]")) {
      expect(part.getAttribute("data-dn-radius")).toBe(radius);
    }
  });
});

it("scales Slider rounding with the smaller anatomy", () => {
  const styles = readFileSync(
    "./src/react/components/Slider/Slider.css",
    "utf8",
  );
  expect(styles).toContain(
    "border-radius: calc(var(--dn-slider-radius) * 0.2142857143)",
  );
});
