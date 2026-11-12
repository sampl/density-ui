// @vitest-environment jsdom
// cspell:ignore NYCT
import "../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import TransitOperationsExample from "./TransitOperationsExample";
import { readFileSync } from "node:fs";
import { transitRoutes } from "../data/transitGeometry";
import {
  getExampleById,
  getPublicExampleById,
  publicExamples,
} from "../examples";

if (!Element.prototype.getAnimations) {
  Element.prototype.getAnimations = () => [];
}

test("transit operations stays private and shows multiple trains with matching selected details", () => {
  const example = getExampleById("transit-operations");
  expect(example?.secret).toBe(true);
  expect(getPublicExampleById("transit-operations")).toBeUndefined();
  expect(publicExamples.some(({ id }) => id === "transit-operations")).toBe(
    false,
  );
  render(<TransitOperationsExample />);
  const monitor = within(screen.getByLabelText("Train status table"));
  const rows = monitor.getAllByRole("row");
  expect(rows).toHaveLength(16);
  const addedTrains = ["A-075", "C-047", "F-115", "2-041", "R-055", "J-029"];
  expect(
    rows
      .slice(-addedTrains.length)
      .map((row) => row.firstElementChild?.textContent),
  ).toEqual(addedTrains);
  expect(
    monitor
      .getByText("A-071")
      .closest("[aria-current]")
      ?.getAttribute("aria-current"),
  ).toBe("true");
  const selected = within(screen.getByLabelText("Selected train details"));
  expect(selected.getByText("A-071")).toBeTruthy();
  expect(selected.getByText("Signal hold · +4 min")).toBeTruthy();
  expect(selected.getByText("NYCT subway · R211 · 10 cars")).toBeTruthy();
  const positions = screen.getByLabelText("15 illustrative train positions");
  expect(positions.children).toHaveLength(15);
  expect(
    Array.from(positions.children)
      .slice(-addedTrains.length)
      .map(
        (marker) => marker.querySelector("title")?.textContent?.split(" · ")[0],
      ),
  ).toEqual(addedTrains);
  expect(screen.queryByText("Train monitor")).toBeNull();
  expect(screen.queryByText("Sorted by operational priority")).toBeNull();
  expect(document.querySelector(".transit-map-legend")).toBeNull();
  const routeBadges = screen.getAllByRole("img", { name: "A train" });
  expect(routeBadges.length).toBeGreaterThan(1);
  for (const badge of routeBadges) {
    expect(badge.hasAttribute("data-dn-icon-only")).toBe(true);
    expect(badge.classList.contains("transit-line-blue")).toBe(true);
    expect(badge.querySelector("svg text")?.textContent).toBe("A");
  }
});

test("transit shows operational footer copy without the map tabs or header badges", () => {
  render(<TransitOperationsExample />);

  expect(
    screen.queryByRole("tablist", { name: "Operations views" }),
  ).toBeNull();
  expect(screen.queryByText("Snapshot / 14:32")).toBeNull();
  expect(screen.queryByText("Desk 04")).toBeNull();
  expect(screen.queryByText("Static showcase")).toBeNull();
  const status = within(screen.getByLabelText("Transit showcase status"));
  expect(
    status.getByText("New York City Transit · Subway operations"),
  ).toBeTruthy();
  expect(status.getByText("Map source · MTA subway network")).toBeTruthy();
  expect(status.getByText("All times Eastern")).toBeTruthy();
});

test("map controls preserve fixed geography, train locations, and subway layer", async () => {
  const user = userEvent.setup();
  render(<TransitOperationsExample />);
  const map = screen.getByRole("img", {
    name: "Actual NYC subway alignments with fictional dispatch positions",
  });
  const fixedScene = map.innerHTML;
  await user.click(screen.getByRole("button", { name: "Zoom in" }));
  await user.click(screen.getByRole("button", { name: "Center map" }));
  expect(map.innerHTML).toBe(fixedScene);
  expect(screen.getByLabelText("Map layer").textContent).toContain("Subway");
  expect(screen.queryByText("NYC Ferry")).toBeNull();
  expect(screen.queryByText("M15-604")).toBeNull();
  expect(
    screen.getByLabelText("Actual MTA subway route geometry").children.length,
  ).toBeGreaterThan(15);
});

test("the map, sidebar, and full-width train table share a bounded workspace", () => {
  render(<TransitOperationsExample />);
  const shell = screen.getByLabelText("Transit operations example");
  const map = screen.getByLabelText(
    "Lower Manhattan and Brooklyn operations map",
  );
  const table = screen.getByLabelText("Train status table");
  const sidebar = screen.getByLabelText("Service alerts and train details");
  const mapBand = map.parentElement;
  const workspace = mapBand?.parentElement;

  expect(table.parentElement).toBe(workspace);
  expect(sidebar.parentElement).toBe(mapBand);
  expect(workspace?.parentElement).toBe(shell);
  const viewport = within(table)
    .getByRole("table")
    .closest(".dn-base-ui-scroll-area-viewport");
  expect(viewport?.closest(".dn-base-ui-scroll-area-both")).toBeTruthy();
  expect(
    table.querySelectorAll(".dn-base-ui-scroll-area-viewport"),
  ).toHaveLength(1);
  expect(sidebar.querySelector(".dn-base-ui-scroll-area-both")).toBeTruthy();
});

test("the title toolbar and train metrics share one scrollable header row", () => {
  render(<TransitOperationsExample />);
  const title = screen.getByText("NYC transit operations");
  const summary = screen.getByText("Total trains");
  const toolbar = title.closest(".transit-title-toolbar");
  const metrics = summary.closest<HTMLDivElement>(".transit-summary");
  const header = title.closest(".transit-header");

  expect(header?.classList.contains("dn-base-ui-scroll-area-both")).toBe(true);
  expect(toolbar?.nextElementSibling).toBe(metrics);
  expect(screen.queryByText("New York / Lower Manhattan sector")).toBeNull();
  expect(screen.queryByRole("button", { name: "Dispatch log" })).toBeNull();
  expect(metrics?.textContent).not.toMatch(/NYCT subway|displayed trains/);
  expect(summary.closest(".transit-summary-cell")?.textContent).toBe(
    "Total trains15",
  );
  expect(
    within(metrics!).getByText("Total lines").closest(".transit-summary-cell")
      ?.textContent,
  ).toBe("Total lines7");
  expect(
    within(metrics!).getByText("On time").closest(".transit-summary-cell")
      ?.textContent,
  ).toBe("On time7Illustrative snapshot");
  expect(
    within(metrics!).getByText("Delayed").closest(".transit-summary-cell")
      ?.textContent,
  ).toBe("Delayed83 require attention");
  expect(
    within(metrics!).getByText("Mean delay").closest(".transit-summary-cell")
      ?.textContent,
  ).toBe("Mean delay1.2 min");
});

test("water and waves cover wide and narrow canvas panes beyond the focused view", () => {
  render(<TransitOperationsExample />);
  const map = screen.getByRole("img", {
    name: "Actual NYC subway alignments with fictional dispatch positions",
  });
  expect(map.getAttribute("overflow")).toBe("visible");
  expect(map.closest(".dn-base-ui-canvas-scene")).toBeTruthy();
  const pattern = map.querySelector("pattern");
  expect(pattern?.getAttribute("patternUnits")).toBe("userSpaceOnUse");
  const [, , viewWidth, viewHeight] = map
    .getAttribute("viewBox")!
    .split(" ")
    .map(Number);
  const waterLayers = [
    map.querySelector(".transit-water"),
    map.querySelector(`rect[fill="url(#${pattern?.id})"]`),
  ];
  for (const layer of waterLayers) {
    expect(layer).toBeTruthy();
    const x = Number(layer!.getAttribute("x"));
    const y = Number(layer!.getAttribute("y"));
    const width = Number(layer!.getAttribute("width"));
    const height = Number(layer!.getAttribute("height"));
    // Model SVG meet sizing, including the side or top space outside its focused viewBox.
    for (const [paneWidth, paneHeight] of [
      [480, 656],
      [1600, 656],
      [3000, 656],
    ]) {
      const scale = Math.min(paneWidth / viewWidth, paneHeight / viewHeight);
      const offsetX = (paneWidth - viewWidth * scale) / 2;
      const offsetY = (paneHeight - viewHeight * scale) / 2;
      expect(offsetX + x * scale).toBeLessThanOrEqual(0);
      expect(offsetY + y * scale).toBeLessThanOrEqual(0);
      expect(offsetX + (x + width) * scale).toBeGreaterThanOrEqual(paneWidth);
      expect(offsetY + (y + height) * scale).toBeGreaterThanOrEqual(paneHeight);
    }
  }
});

test("all map and train route identities use the official MTA color families", () => {
  render(<TransitOperationsExample />);
  // MTA Colors dataset 3uhz-sej2, verified November 5, 2026.
  const families = [
    { routes: ["1", "2", "3"], family: "red", color: "#D82233" },
    { routes: ["4", "5", "5 Peak", "6"], family: "green", color: "#009952" },
    { routes: ["7"], family: "purple", color: "#9A38A1" },
    { routes: ["A", "C", "E"], family: "blue", color: "#0062CF" },
    { routes: ["B", "D", "F", "M"], family: "orange", color: "#EB6800" },
    { routes: ["G"], family: "light-green", color: "#799534" },
    { routes: ["J", "Z"], family: "brown", color: "#8E5C33" },
    { routes: ["L", "SF", "SR", "ST"], family: "gray", color: "#7C858C" },
    { routes: ["N", "Q", "R", "W"], family: "yellow", color: "#F6BC26" },
    { routes: ["SIR"], family: "sir", color: "#08179C" },
  ];
  const routeStyles = readFileSync("src/apps/transit-operations.css", "utf8");
  expect(
    transitRoutes.every(({ routes }) =>
      families.some((family) => family.routes.includes(routes[0])),
    ),
  ).toBe(true);
  const tracks = screen.getByLabelText(
    "Actual MTA subway route geometry",
  ).children;
  for (const { routes, family, color } of families) {
    const rule = routeStyles
      .split(`.transit-line-${family} {`)[1]
      ?.split("}")[0];
    expect(rule?.toLowerCase()).toContain(
      `--transit-route-color: ${color.toLowerCase()}`,
    );
    transitRoutes.forEach((route, index) => {
      if (routes.includes(route.routes[0])) {
        expect(tracks[index].classList.contains(`transit-line-${family}`)).toBe(
          true,
        );
      }
    });
    for (const route of routes) {
      for (const badge of screen.queryAllByRole("img", {
        name: `${route} train`,
      })) {
        expect(badge.classList.contains(`transit-line-${family}`)).toBe(true);
      }
    }
  }
  expect(
    screen.getAllByRole("img", { name: "F train" }).length,
  ).toBeGreaterThan(1);
  expect(
    screen.getAllByRole("img", { name: "R train" }).length,
  ).toBeGreaterThan(1);
});

test("train table shows measured occupancy without vehicle icons", () => {
  render(<TransitOperationsExample />);
  const table = within(screen.getByLabelText("Train status table"));
  const occupancy = table.getByRole("meter", {
    name: "A-071 estimated occupancy",
  });
  expect(occupancy.getAttribute("aria-valuenow")).toBe("82");
  expect(occupancy.getAttribute("aria-valuemax")).toBe("100");
  expect(table.getAllByRole("meter")).toHaveLength(15);
  expect(table.getByText("82%")).toBeTruthy();
  expect(
    table.getByText("A-071").closest("td")?.querySelector("svg"),
  ).toBeNull();
});

test("train delays use shared warning rows and success cells for on-time trains", () => {
  render(<TransitOperationsExample />);
  const table = within(screen.getByLabelText("Train status table"));
  expect(
    table.getByText("A-071").closest("tr")?.getAttribute("data-dn-color"),
  ).toBe("warning");
  const onTime = table.getByText("F-112").closest("tr")!;
  expect(
    within(onTime)
      .getByText("On time")
      .closest("td")
      ?.getAttribute("data-dn-color"),
  ).toBe("success");
});
