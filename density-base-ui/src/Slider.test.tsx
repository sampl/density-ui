import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Slider } from "./index";

describe("Slider", () => {
  it("renders Slider label, value, and styled anatomy", () => {
      render(
        <Slider
          density-size="lg"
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
