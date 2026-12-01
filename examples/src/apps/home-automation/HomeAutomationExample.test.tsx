// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import HomeAutomationExample from "./HomeAutomationExample";

test("the dashboard scrolls independently of the sidebar and status bar", () => {
  render(<HomeAutomationExample />);

  const scrollViewport = ".dn-base-ui-scroll-area-viewport";
  const dashboard = screen.getByRole("heading", { name: "Stats" });
  const viewport = dashboard.closest(scrollViewport);

  expect(viewport).toBeTruthy();
  expect(
    screen.getByRole("heading", { name: "Lights" }).closest(scrollViewport),
  ).toBe(viewport);
  expect(
    screen
      .getByRole("navigation", { name: "Home controls" })
      .closest(scrollViewport),
  ).toBeNull();
  expect(
    screen.getByRole("group", { name: "Home status" }).closest(scrollViewport),
  ).toBeNull();
});

test("floor plan shows occupants without room labels and uses illustrative zoom controls", () => {
  render(<HomeAutomationExample />);

  const floor = within(
    screen.getByRole("group", { name: "Floor plan room map" }),
  );
  const drawing = floor.getByRole("group", {
    name: "Architectural floor plan",
  });

  expect(drawing.textContent).toBe("");
  expect(drawing.getAttribute("preserveAspectRatio")).toBe("xMidYMid meet");
  expect(
    drawing.parentElement?.contains(
      floor.getByRole("img", { name: "Dog in Living room" }),
    ),
  ).toBe(true);
  expect(
    floor
      .getByRole("button", { name: "Zoom into floor plan" })
      .hasAttribute("disabled"),
  ).toBe(true);
  expect(
    floor
      .getByRole("button", { name: "Zoom out of floor plan" })
      .hasAttribute("disabled"),
  ).toBe(true);
});

test("the Rooms canvas matches the other overview surfaces", () => {
  render(<HomeAutomationExample />);

  const canvas = screen.getByRole("group", { name: "Floor plan room map" });
  const media = screen.getByRole("group", { name: "Now playing" });
  const weather = screen.getByRole("group", { name: "Today’s weather" });

  expect(
    [canvas, media, weather].map((widget) =>
      widget.getAttribute("data-dn-depth"),
    ),
  ).toEqual(["0", "0", "0"]);
});

test("precipitation forecast renders a bar for each hour", () => {
  render(<HomeAutomationExample />);

  const chart = screen.getByRole("img", {
    name: "Today’s precipitation chance forecast",
  });
  const bars = within(chart).getAllByRole("img");

  expect(bars).toHaveLength(24);
  expect(bars[0]).toBe(within(chart).getByRole("img", { name: "12 am: 10" }));
  expect(bars[23]).toBe(within(chart).getByRole("img", { name: "11 pm: 10" }));
});

test("system status shows neutral sparklines for each metric", () => {
  render(<HomeAutomationExample />);

  const status = within(screen.getByRole("group", { name: "Home status" }));
  const charts = status.getAllByRole("img", {
    name: /over the last nine minutes/,
  });

  expect(charts).toHaveLength(3);
  for (const chart of charts) {
    expect(
      chart
        .closest("[data-dn-chart-color]")
        ?.getAttribute("data-dn-chart-color"),
    ).toBe("neutral");
  }
});
