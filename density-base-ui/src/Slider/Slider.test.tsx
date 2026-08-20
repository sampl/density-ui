import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { Slider } from "../index";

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
});

it("keeps the thumb visible above a contrasting rail", () => {
  const sliderStyles = readFileSync("./src/Slider/Slider.css", "utf8");

  expect(sliderStyles).toMatch(
    /\.dn-base-ui-slider-track\s*\{[^}]*overflow:\s*visible/s,
  );
  expect(sliderStyles).toContain("background: var(--dn-color-surface-active)");
});
