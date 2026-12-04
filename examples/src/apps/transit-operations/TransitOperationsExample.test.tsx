// @vitest-environment jsdom
// cspell:ignore NYCT
import "../../../../src/react/test/setup";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { hydrateRoot, type Root } from "react-dom/client";
import { expect, test, vi } from "vitest";
import TransitOperationsExample from "./TransitOperationsExample";
import { readFileSync } from "node:fs";
import { convert } from "@asamuzakjp/css-color";
import { transitRoutes, transitStations } from "./data/transitGeometry";
import {
  getExampleById,
  getPublicExampleById,
  publicExamples,
} from "../../examples";

if (!Element.prototype.getAnimations) {
  Element.prototype.getAnimations = () => [];
}

test("the server-rendered transit map hydrates with its original accessible labels", async () => {
  const container = document.createElement("div");
  container.innerHTML = renderToString(<TransitOperationsExample />);
  document.body.append(container);
  const firstStation = container.querySelector(".transit-stations circle");
  const onRecoverableError = vi.fn();
  let root: Root | undefined;
  try {
    await act(async () => {
      root = hydrateRoot(container, <TransitOperationsExample />, {
        onRecoverableError,
      });
    });
    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(container.querySelector(".transit-stations circle")).toBe(
      firstStation,
    );
    expect(
      Array.from(
        container.querySelectorAll(".transit-stations title"),
        (title) => title.textContent,
      ),
    ).toEqual(
      transitStations.map(
        (station) => `${station.name} · ${station.routes.join(" ")}`,
      ),
    );
    const trains = container.querySelector(
      '[aria-label="15 illustrative train positions"]',
    );
    expect(trains?.querySelector("title")?.textContent).toBe(
      "A-071 · Signal hold · 4 min delay",
    );
    expect(trains?.querySelectorAll("title")).toHaveLength(15);
  } finally {
    await act(async () => root?.unmount());
    container.remove();
  }
});

test("the public transit example shows the same trains in the table and map", () => {
  const example = getExampleById("transit-operations");
  expect(example?.component).toBe(TransitOperationsExample);
  expect(getPublicExampleById("transit-operations")).toBe(example);
  expect(publicExamples).toContain(example);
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
  expect(screen.queryByLabelText("Selected train A-071")).toBeNull();
  expect(screen.queryByLabelText("Selected train details")).toBeNull();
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
  const time = status.getByText("14:32:08 EDT");
  expect(time.closest(".example-bar-group")).toBe(
    screen.getByLabelText("Transit showcase status").lastElementChild,
  );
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
  const layerPicker = screen.getByLabelText("Map layer");
  expect(layerPicker.textContent).toContain("Subway");
  expect(
    layerPicker
      .closest(".dn-base-ui-canvas-overlay")
      ?.getAttribute("data-position"),
  ).toBe("top-right");
  expect(screen.queryByLabelText("North up")).toBeNull();
  expect(screen.queryByText("Lower Manhattan / Brooklyn")).toBeNull();
  expect(
    screen.queryByText("Geographic routes · illustrative vehicle positions"),
  ).toBeNull();
  expect(screen.queryByText("MTA route geometry · offline extract")).toBeNull();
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
  const sidebar = screen.getByLabelText("Service alerts");
  const mapBand = map.parentElement;
  const workspace = mapBand?.parentElement;

  expect(table.parentElement).toBe(workspace);
  expect(sidebar.parentElement).toBe(mapBand);
  expect(within(sidebar).getByText("Service alerts")).toBeTruthy();
  expect(within(sidebar).getAllByText(/ · Illustrative$/)).toHaveLength(8);
  expect(within(sidebar).queryByText("3 open")).toBeNull();
  expect(workspace?.parentElement).toBe(shell);
  const viewport = within(table)
    .getByRole("table")
    .closest(".dn-base-ui-scroll-area-viewport");
  const tableScrollArea = viewport?.parentElement;
  expect(
    tableScrollArea?.classList.contains("dn-base-ui-scroll-area-both"),
  ).toBe(true);
  expect(tableScrollArea?.parentElement).toBe(table.firstElementChild);
  expect(table.closest(".dn-base-ui-scroll-area")).toBeNull();
  expect(
    table.querySelectorAll(".dn-base-ui-scroll-area-viewport"),
  ).toHaveLength(1);
  expect(sidebar.querySelector(".dn-base-ui-scroll-area-both")).toBeTruthy();
});

test("the MTA logo and citywide metrics share one scrollable header row", () => {
  render(<TransitOperationsExample />);
  const logo = screen.getByRole("img", { name: "MTA" });
  const summary = screen.getByText("Subway routes");
  const toolbar = logo.closest<HTMLDivElement>(".transit-title-toolbar");
  const metrics = summary.closest<HTMLDivElement>(".transit-summary");
  const header = logo.closest(".transit-header");

  expect(logo.getAttribute("src")).toContain("mta-logo.svg");
  expect(header?.textContent).not.toContain("14:32:08 EDT");
  expect(header?.classList.contains("dn-base-ui-scroll-area-both")).toBe(true);
  expect(toolbar?.nextElementSibling).toBe(metrics);
  expect(screen.queryByText("New York / Lower Manhattan sector")).toBeNull();
  expect(screen.queryByRole("button", { name: "Dispatch log" })).toBeNull();
  expect(metrics?.textContent).not.toMatch(/NYCT subway|displayed trains/);
  expect(
    Array.from(
      metrics!.querySelectorAll(".transit-summary-cell"),
      (cell) => cell.textContent,
    ),
  ).toEqual([
    "Subway routes25",
    "Subway cars6,712",
    "2024 weekday on-time81.62%",
    "2024 terminal delays / mo32,321",
    "2024 weekday additional train time31 sec",
  ]);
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
  const [viewX, viewY, viewWidth, viewHeight] = map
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
      expect(offsetX + (x - viewX) * scale).toBeLessThanOrEqual(0);
      expect(offsetY + (y - viewY) * scale).toBeLessThanOrEqual(0);
      expect(offsetX + (x + width - viewX) * scale).toBeGreaterThanOrEqual(
        paneWidth,
      );
      expect(offsetY + (y + height - viewY) * scale).toBeGreaterThanOrEqual(
        paneHeight,
      );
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
  const routeStyles = readFileSync(
    "src/apps/transit-operations/transit-operations.css",
    "utf8",
  );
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

test("map overlays do not add padding around their controls", () => {
  const { container } = render(<TransitOperationsExample />);
  const overlays = container.querySelectorAll(".dn-base-ui-canvas-overlay");
  expect(overlays).toHaveLength(2);
  for (const overlay of overlays)
    expect(overlay.getAttribute("data-dn-padding")).toBe("none");
});

test("train rows separate stations and show fixed arrival timings", () => {
  render(<TransitOperationsExample />);
  const table = within(screen.getByLabelText("Train status table"));
  const headers = table
    .getAllByRole("columnheader")
    .map((cell) => cell.textContent);
  expect(headers).toEqual([
    "Vehicle",
    "Line",
    "Destination",
    "Location",
    "Next station",
    "Status",
    "Delay",
    "Headway",
    "Last update",
    "Last arrival",
    "Next arrival",
    "Terminal ETA",
    "Load",
    "Actions",
  ]);
  const heldTrain = within(table.getByText("A-071").closest("tr")!);
  expect(heldTrain.getByText("High St").closest("td")).not.toBe(
    heldTrain.getByText("Jay St–MetroTech").closest("td"),
  );
  for (const value of ["3m ago", "14:26:40", "14:36:10", "15:18"]) {
    expect(heldTrain.getByText(value)).toBeTruthy();
  }
});

test("only signal-held trains offer an illustrative release action", async () => {
  const user = userEvent.setup();
  render(<TransitOperationsExample />);
  const table = within(screen.getByLabelText("Train status table"));
  const release = table.getByRole("button", { name: "Release" });
  expect(table.getAllByRole("button")).toHaveLength(1);
  const row = release.closest("tr")!;
  expect(within(row).getByText("Signal hold")).toBeTruthy();
  expect(within(row).getByText("A-071")).toBeTruthy();
  expect(release.closest("td")).toBe(row.lastElementChild);
  await user.click(release);
  expect(within(row).getByText("Signal hold")).toBeTruthy();
  expect(table.getAllByRole("row")).toHaveLength(16);
});

test("the initial map focuses the geography while keeping its scale visible", () => {
  render(<TransitOperationsExample />);
  const map = screen.getByRole("img", {
    name: "Actual NYC subway alignments with fictional dispatch positions",
  });
  const [x, y, width, height] = map
    .getAttribute("viewBox")!
    .split(" ")
    .map(Number);
  expect(1000 / width).toBeCloseTo(1.32, 2);
  expect(900 / height).toBeCloseTo(1.32, 2);
  expect(x + width / 2).toBe(500);
  expect(y + height / 2).toBe(450);
  const scale = map.querySelector("foreignObject:has(.dn-base-ui-map-scale)")!;
  expect(scale).toBeTruthy();
  expect(Number(scale.getAttribute("x"))).toBeGreaterThanOrEqual(x);
  expect(
    Number(scale.getAttribute("y")) + Number(scale.getAttribute("height")),
  ).toBeLessThanOrEqual(y + height);
});

test("the map keeps A-071 while omitting its selection outline and text callout", () => {
  render(<TransitOperationsExample />);
  const map = screen.getByRole("img", {
    name: "Actual NYC subway alignments with fictional dispatch positions",
  });
  expect(
    map.querySelector(
      ".transit-selected-ring, .transit-selected-dot, .transit-map-callout",
    ),
  ).toBeNull();
  expect(within(map).queryByText("A-071 · Signal hold")).toBeNull();
  const marker = within(map).getByText(
    "A-071 · Signal hold · 4 min delay",
  ).parentElement!;
  expect(marker.querySelector(".transit-vehicle-marker")).toBeTruthy();
  expect(marker.querySelector(".transit-delay-dot")).toBeTruthy();
});

test("theme-derived water stays darker than land in dark and light palettes", () => {
  const styles = readFileSync(
    "src/apps/transit-operations/transit-operations.css",
    "utf8",
  );
  const water = styles.match(/--transit-map-water:\s*([^;]+);/)![1];
  for (const palette of ["nord-dark", "nord-light"]) {
    const theme = readFileSync(
      `../src/theme/themes/density-${palette}.css`,
      "utf8",
    );
    const land = theme.match(/--dn-color-depth-1:\s*([^;]+);/)![1];
    const waterColor = water.replace("var(--dn-color-depth-1)", land);
    const [landLightness] = convert.colorToOklch(land);
    const [waterLightness] = convert.colorToOklch(waterColor);
    expect(landLightness - waterLightness).toBeCloseTo(0.08, 5);
  }
});

test("transparent land outlines leave route casings visible and the layer picker has no stack icon", () => {
  const style = document.createElement("style");
  style.textContent = readFileSync(
    "src/apps/transit-operations/transit-operations.css",
    "utf8",
  );
  document.head.append(style);
  try {
    const { container } = render(<TransitOperationsExample />);
    expect(
      getComputedStyle(container.querySelector(".transit-land")!).stroke,
    ).toBe("transparent");
    expect(
      getComputedStyle(container.querySelector(".transit-route-casing")!)
        .stroke,
    ).toBe("var(--dn-color-depth-0)");
    const picker = screen.getByRole("combobox", { name: "Map layer" });
    expect(picker.textContent).toContain("Subway");
    expect(
      picker
        .closest(".dn-base-ui-canvas-overlay")
        ?.querySelector(".lucide-layers"),
    ).toBeNull();
  } finally {
    style.remove();
  }
});
