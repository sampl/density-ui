import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { Slider } from "../../index";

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

  it("keeps the rail, thumb, and value when the fill is hidden", () => {
    render(
      <Slider
        label="Zoom"
        orientation="vertical"
        showFill={false}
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
  });
});

it("keeps the thumb visible above a contrasting rail", () => {
  const sliderStyles = readFileSync(
    "./src/react/components/Slider/Slider.css",
    "utf8",
  );

  expect(sliderStyles).toMatch(
    /\.dn-base-ui-slider-track\s*\{[^}]*overflow:\s*visible/s,
  );
  expect(sliderStyles).toContain("background: var(--dn-color-surface-active)");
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
