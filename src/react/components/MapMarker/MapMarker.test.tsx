import {
  render,
  screen,
  waitForElementToBeRemoved,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { MapMarker } from "../../index";

describe("MapMarker", () => {
  it("uses a decorative dot by default and accepts swatch, size, and color", () => {
    const { container, rerender } = render(<MapMarker label="Station" />);
    const getIndicator = () =>
      container.querySelector(".dn-base-ui-map-marker-indicator");
    expect(getIndicator()?.getAttribute("data-dn-indicator-style")).toBe("dot");
    expect(getIndicator()?.getAttribute("aria-hidden")).toBe("true");

    rerender(
      <MapMarker
        label="Station"
        indicatorStyle="swatch"
        color="blue"
        size="lg"
      />,
    );
    expect(getIndicator()?.getAttribute("data-dn-indicator-style")).toBe(
      "swatch",
    );
    expect(getIndicator()?.getAttribute("data-dn-color")).toBe("blue");
    expect(container.firstElementChild?.getAttribute("data-dn-size")).toBe(
      "lg",
    );
  });

  it("omits empty labels and supports a label without an indicator", () => {
    const { container, rerender } = render(<MapMarker label="  " />);
    expect(container.querySelector(".dn-base-ui-map-marker-label")).toBeNull();

    rerender(<MapMarker label={0} indicatorStyle="none" />);
    expect(screen.getByText("0")).toBeTruthy();
    expect(
      container.querySelector(".dn-base-ui-map-marker-indicator"),
    ).toBeNull();
  });

  it("defaults to a top label and only applies placement when there is an indicator", () => {
    const { container, rerender } = render(<MapMarker label="Station" />);
    const marker = container.firstElementChild!;
    const position = () =>
      marker.getAttribute("data-dn-map-marker-label-position");
    expect(position()).toBe("top");

    for (const labelPosition of ["right", "bottom", "left"] as const) {
      rerender(<MapMarker label="Station" labelPosition={labelPosition} />);
      expect(position()).toBe(labelPosition);
    }

    rerender(
      <MapMarker label="Station" labelPosition="right" indicatorStyle="none" />,
    );
    expect(position()).toBeNull();
    expect(screen.getByText("Station")).toBeTruthy();
  });

  it("exposes an accessible name for a standalone indicator", () => {
    render(<MapMarker aria-label="Train station" />);
    expect(screen.getByRole("img", { name: "Train station" })).toBeTruthy();
  });

  it("shows a tooltip on keyboard focus", async () => {
    const user = userEvent.setup();
    render(<MapMarker label="Station" tooltip="Open until six" />);

    await user.tab();
    const marker = screen.getByRole("img", { name: "Station" });
    expect(document.activeElement).toBe(marker);
    expect(await screen.findByText("Open until six")).toBeTruthy();

    await user.keyboard("{Escape}");
    expect(screen.queryByText("Open until six")).toBeNull();
  });

  it("opens the popover by hover and keyboard activation", async () => {
    const user = userEvent.setup();
    render(
      <MapMarker
        aria-label="Station details"
        popover={<a href="#hours">Hours</a>}
      />,
    );
    const marker = screen.getByRole("button", { name: "Station details" });
    await user.hover(marker);
    expect(
      await screen.findByRole("dialog", { name: "Station details" }),
    ).toBeTruthy();
    await Promise.all([
      waitForElementToBeRemoved(() => screen.queryByRole("dialog")),
      user.pointer({ target: document.body }),
    ]);
    await user.tab();
    expect(document.activeElement).toBe(marker);
    await user.keyboard("{Enter}");
    expect(
      (await screen.findByRole("dialog", { name: "Station details" }))
        .textContent,
    ).toBe("Hours");
  });
});
