import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { setDensityDebugMode } from "../../debugMode";
import { MapLocationDot } from "./MapLocationDot";

describe("MapLocationDot", () => {
  it("uses debug red for the center, pulse, and accuracy paint", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/MapLocationDot/MapLocationDot.css",
      "utf8",
    );
    document.head.append(style);

    try {
      render(<MapLocationDot accuracyRadius={24} pulsing />);
      const marker = screen.getByRole("img", { name: "Current location" });
      const [accuracy, pulse, center] = marker.querySelectorAll("svg");
      const color = "--dn-color-map-location";
      const markerColor = () =>
        getComputedStyle(marker).getPropertyValue(color);
      const normal = markerColor();

      expect(marker.hasAttribute("data-dn-size")).toBe(false);
      setDensityDebugMode(true);
      expect(markerColor()).toBe("var(--dn-color-debug)");
      expect(getComputedStyle(center).fill).toBe(`var(${color})`);
      expect(getComputedStyle(pulse).stroke).toBe(`var(${color})`);
      expect(getComputedStyle(accuracy).stroke).toContain(`var(${color})`);

      setDensityDebugMode(false);
      expect(markerColor()).toBe(normal);
    } finally {
      setDensityDebugMode(false);
      style.remove();
    }
  });

  it("shows a labeled dot without an accuracy area or pulse by default", () => {
    render(<MapLocationDot />);

    const marker = screen.getByRole("img", { name: "Current location" });
    expect(
      marker.querySelector(".dn-base-ui-map-location-dot-accuracy"),
    ).toBeNull();
    expect(
      marker.querySelector(".dn-base-ui-map-location-dot-pulse"),
    ).toBeNull();
  });

  it("keeps the pulse separate from the pixel-sized accuracy area", () => {
    const { rerender } = render(
      <MapLocationDot
        accuracyRadius={24}
        pulsing
        label="Field crew location"
      />,
    );

    const marker = screen.getByRole("img", { name: "Field crew location" });
    const ring = marker.querySelector<SVGSVGElement>(
      ".dn-base-ui-map-location-dot-accuracy",
    );
    expect(ring?.style.width).toBe("48px");
    expect(ring?.style.height).toBe("48px");
    expect(
      marker.querySelector(".dn-base-ui-map-location-dot-pulse"),
    ).not.toBeNull();

    rerender(
      <MapLocationDot accuracyRadius={-1} label="Field crew location" />,
    );
    expect(
      marker.querySelector(".dn-base-ui-map-location-dot-accuracy"),
    ).toBeNull();
  });
});
