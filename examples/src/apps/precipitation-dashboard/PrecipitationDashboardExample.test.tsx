// @vitest-environment jsdom
// cspell:ignore ponding
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import mapArtwork from "./assets/themed-political-map.svg?raw";
import PrecipitationDashboardExample from "./PrecipitationDashboardExample";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  // cspell:ignore unstub
  vi.unstubAllGlobals();
});

test("shows the grouped sample layers and positions the compass", () => {
  render(<PrecipitationDashboardExample />);

  const map = within(
    screen.getByRole("region", { name: "Political boundaries map" }),
  );
  const mapOptions = map.getByRole("complementary", { name: "Map options" });
  expect(
    mapOptions
      .closest(".dn-base-ui-canvas-overlay")
      ?.getAttribute("data-position"),
  ).toBe("top-left");
  expect(
    mapOptions
      .closest(".dn-base-ui-canvas-overlay")
      ?.getAttribute("data-dn-padding"),
  ).toBe("none");
  expect(
    within(mapOptions).queryByRole("heading", { name: "Map options" }),
  ).toBeNull();
  expect(within(mapOptions).queryByText("Layers")).toBeNull();
  expect(within(mapOptions).queryByText("Political boundaries")).toBeNull();
  const groupedLayers = [
    [
      "Precipitation",
      ["Live precipitation", "Hourly precipitation", "Hail", "Snow depth"],
    ],
    [
      "Atmosphere",
      [
        "Air temperature",
        "Wind speed",
        "Humidity",
        "Solar radiation",
        "Air quality",
      ],
    ],
    [
      "Soil",
      [
        "Soil moisture",
        "Soil temperature",
        "Saturation depth",
        "Ponding",
        "Frost",
        "Soil texture",
      ],
    ],
    ["Insights", ["Radar quality"]],
  ] as const;
  const layerViewport = mapOptions.querySelector(
    ".dn-base-ui-view-scroll-area > .dn-base-ui-scroll-area-viewport",
  );
  expect(layerViewport).toBeTruthy();
  expect(mapOptions.getAttribute("data-dn-padding")).toBe("md");
  expect(layerViewport?.querySelector('[data-dn-gap="md"]')).toBeTruthy();
  expect(
    within(mapOptions)
      .getAllByRole("heading")
      .map((heading) => heading.textContent),
  ).toEqual(groupedLayers.map(([name]) => name));
  for (const [name, layers] of groupedLayers) {
    const list = within(within(mapOptions).getByRole("list", { name }));
    const rows = list.getAllByRole("listitem");
    expect(rows.map((item) => item.getAttribute("aria-label"))).toEqual(
      layers.map((layer) => `${layer}, unavailable in this snapshot`),
    );
    for (const row of rows) {
      expect(row.getAttribute("data-dn-emphasis")).toBe("secondary");
      expect(
        row.querySelector(
          ".dn-base-ui-badge[data-dn-icon-only] > .dn-base-ui-badge-start > *",
        ),
      ).toBeTruthy();
    }
    expect(
      within(mapOptions)
        .getByRole("heading", { name })
        .getAttribute("data-dn-emphasis"),
    ).toBe("tertiary");
    const coloredIcons = rows.flatMap((row) =>
      Array.from(row.querySelectorAll(".dn-base-ui-badge[data-dn-color]")),
    );
    expect(coloredIcons).toHaveLength(
      name === "Precipitation" || name === "Atmosphere" ? layers.length : 0,
    );
  }
  const livePrecipitation = within(mapOptions).getByRole("listitem", {
    name: "Live precipitation, unavailable in this snapshot",
  });
  expect(
    livePrecipitation.querySelector(
      '.dn-base-ui-indicator[data-dn-indicator-style="dot"][data-dn-color="red"][data-dn-size="sm"]',
    ),
  ).toBeTruthy();
  expect(livePrecipitation.querySelector("svg")).toBeNull();
  const legendElement = map.getByLabelText("Illustrative rain intensity");
  const legend = within(legendElement);
  expect(legend.getByText("Less rain")).toBeTruthy();
  expect(legend.getByText("More rain")).toBeTruthy();
  const legendOverlay = legendElement.closest(".dn-base-ui-canvas-overlay");
  const scaleOverlay = map
    .getByRole("img", { name: /Map scale/ })
    .closest(".dn-base-ui-canvas-overlay");
  expect(legendOverlay?.getAttribute("data-position")).toBe("bottom-left");
  expect(scaleOverlay?.getAttribute("data-position")).toBe("bottom-left");
  expect(scaleOverlay?.getAttribute("data-surface")).toBe("transparent");
  expect(legendOverlay).not.toBe(scaleOverlay);
  const compass = map.getByRole("img", { name: /Compass/ });
  expect(
    compass
      .closest(".dn-base-ui-canvas-overlay")
      ?.getAttribute("data-position"),
  ).toBe("bottom-right");
  expect(compass.getAttribute("data-dn-size")).toBe("sm");
});

test("bundles country and regional geometry with transparent Great Lakes and no external art", () => {
  const artwork = new DOMParser().parseFromString(mapArtwork, "image/svg+xml");
  expect(artwork.documentElement.localName).toBe("svg");
  expect(
    Array.from(artwork.querySelectorAll("path[data-country]"), (path) =>
      path.getAttribute("data-country"),
    ).sort(),
  ).toEqual(["CAN", "MEX", "USA"]);
  const countryBorders = artwork.querySelector(
    'path[data-boundaries="international"]',
  );
  const stateBorders = artwork.querySelector(
    'path[data-boundaries="regional"]',
  );
  expect(countryBorders?.getAttribute("d")).toBeTruthy();
  expect(stateBorders?.getAttribute("d")).toBeTruthy();
  expect(countryBorders?.getAttribute("stroke")).toBe(
    "var(--dn-color-border-strong, #71869e)",
  );
  expect(stateBorders?.getAttribute("stroke")).toBe(
    "var(--dn-color-border-strong, #71869e)",
  );
  expect(
    artwork
      .querySelector("[data-country]")
      ?.parentElement?.getAttribute("fill"),
  ).toBe("var(--dn-color-depth-1, #27394c)");
  for (const borders of [countryBorders, stateBorders]) {
    expect(borders?.getAttribute("stroke-width")).toBe("1.1");
  }
  expect(countryBorders?.getAttribute("stroke-opacity")).toBe("0.5");
  expect(stateBorders?.getAttribute("stroke-opacity")).toBe("0.25");
  expect(
    artwork
      .querySelector("[data-country]")
      ?.parentElement?.getAttribute("stroke-opacity"),
  ).toBe("0");
  expect(
    artwork
      .querySelector('use[stroke][href="#great-lakes"]')
      ?.getAttribute("stroke-opacity"),
  ).toBe("0");
  const lakeShapes = Array.from(
    artwork.querySelectorAll("path[data-lake]"),
    (lake) => lake.getAttribute("data-lake"),
  );
  expect(lakeShapes).toEqual([
    "Lake Superior",
    "Lake Michigan",
    "Lake Huron",
    "Lake Erie",
    "Lake Ontario",
  ]);
  expect(
    artwork
      .querySelector('mask use[href="#great-lakes"]')
      ?.getAttribute("fill"),
  ).toBe("black");
  expect(
    artwork.querySelector('[mask="url(#land-without-lakes)"]'),
  ).toBeTruthy();
  expect(
    artwork
      .querySelector('use[stroke][href="#great-lakes"]')
      ?.getAttribute("stroke-width"),
  ).toBe("0.77");
  expect(
    artwork.querySelector(
      "text, image, foreignObject, [href]:not([href^='#'])",
    ),
  ).toBeNull();
});

test("independently expands weather charts and daily tables for each metric", () => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(
    DOMRect.fromRect({ width: 280, height: 100 }),
  );
  render(<PrecipitationDashboardExample />);

  const weather = within(
    screen.getByRole("complementary", { name: "Atlanta weather" }),
  );
  const precipitation = within(
    weather.getByRole("img", { name: "Hourly precipitation chance" }),
  );
  expect(precipitation.getAllByRole("img")).toHaveLength(48);
  for (const sample of [
    "Mon 00:00: 24",
    "Mon 12:00: 0",
    "Tue 19:00: 92",
    "Tue 23:00: 89",
  ]) {
    expect(precipitation.getByRole("img", { name: sample })).toBeTruthy();
  }
  expect(
    weather.getByRole("button", {
      name: "Precipitation 92%",
    }),
  ).toBeTruthy();
  expect(weather.queryByText("Five-day forecast")).toBeNull();
  expect(
    weather
      .getAllByRole("button")
      .slice(0, 4)
      .map((button) => button.getAttribute("aria-expanded")),
  ).toEqual(["true", "true", "false", "false"]);
  expect(
    weather
      .getAllByRole("button")
      .slice(0, 4)
      .map((button) => button.textContent),
  ).toEqual([
    "Temperature 38–64 °F",
    "Precipitation 92%",
    "Humidity 86%",
    "Wind speed 16 mph",
  ]);
  expect(
    weather.getByRole("table", { name: "Daily temperature forecast" }),
  ).toBeTruthy();
  for (const [name, summary] of [
    ["Humidity", "86%"],
    ["Wind speed", "16 mph"],
  ]) {
    const section = weather.getByRole("button", { name: `${name} ${summary}` });
    expect(section.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(section);
    expect(section.getAttribute("aria-expanded")).toBe("true");
    expect(
      weather.getByRole("table", {
        name: `Daily ${name.toLowerCase()} forecast`,
      }),
    ).toBeTruthy();
  }
  for (const metric of [
    "temperature",
    "precipitation",
    "humidity",
    "wind speed",
  ]) {
    const table = weather.getByRole("table", {
      name: `Daily ${metric} forecast`,
    });
    expect(table.getAttribute("data-dn-emphasis")).toBe("tertiary");
    for (const header of within(table).getAllByRole("columnheader")) {
      expect(
        header.querySelector('[data-dn-emphasis="tertiary"]'),
      ).toBeTruthy();
    }
  }
  for (const name of [
    "Hourly high temperature",
    "Hourly low temperature",
    "Hourly humidity",
    "Hourly wind speed",
  ]) {
    expect(
      within(weather.getByRole("img", { name })).getAllByRole("img"),
    ).toHaveLength(48);
  }
});

test("keeps the Atlanta heading above the collapsible forecast", () => {
  render(<PrecipitationDashboardExample />);

  const weather = within(
    screen.getByRole("complementary", { name: "Atlanta weather" }),
  );
  const heading = weather.getByRole("heading", { name: "Atlanta, Georgia" });
  const sections = weather.getByRole("region", { name: "Five-day forecast" });
  expect(heading.compareDocumentPosition(sections)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  );
  expect(weather.queryByRole("group", { name: "Weather summary" })).toBeNull();
  expect(
    within(sections).getByText("Past 48 hours · 0.32 in observed"),
  ).toBeTruthy();
  expect(
    weather.getByRole("heading", { name: "Atlanta, Georgia" }),
  ).toBeTruthy();
  expect(weather.queryByText("Sample weather data")).toBeNull();
  const forecast = within(
    weather.getByRole("table", { name: "Daily precipitation forecast" }),
  );
  expect(forecast.getAllByRole("row")).toHaveLength(6);
  expect(
    forecast.getByRole("columnheader", { name: "Peak rain chance" }),
  ).toBeTruthy();
  const monday = within(forecast.getByRole("row", { name: /Mon/ }));
  expect(monday.getByText("Partly cloudy")).toBeTruthy();
  expect(monday.getByText("24%")).toBeTruthy();
  const tuesday = within(forecast.getByRole("row", { name: /Tue/ }));
  expect(tuesday.getByText("Rain")).toBeTruthy();
  expect(tuesday.getByText("92%")).toBeTruthy();
  fireEvent.click(
    within(sections).getByRole("button", { name: /^Temperature/ }),
  );
  fireEvent.click(
    within(sections).getByRole("button", { name: /^Precipitation/ }),
  );
  expect(
    within(sections).queryByRole("table", {
      name: "Daily precipitation forecast",
    }),
  ).toBeNull();
  expect(weather.getByRole("heading", { name: "Atlanta, Georgia" })).toBe(
    heading,
  );
});

test("keeps the weather available if the map artwork fails", () => {
  render(<PrecipitationDashboardExample />);

  const map = screen.getByRole("img", {
    name: /Political boundaries of Canada, Mexico/,
  });
  const artwork = map.querySelector("use");
  expect(artwork?.getAttribute("href")).toMatch(
    /themed-political-map\.svg#map-geometry$/,
  );
  fireEvent.error(artwork!);

  expect(screen.getByText("Map image unavailable")).toBeTruthy();
  expect(
    screen.getByRole("table", { name: "Daily precipitation forecast" }),
  ).toBeTruthy();
});

test("keeps search and Add location static and navigates to the existing sections", () => {
  render(<PrecipitationDashboardExample />);

  const search = screen.getByRole<HTMLInputElement>("searchbox", {
    name: "Find a location",
  });
  const addLocation = screen.getByRole("button", { name: "Add location" });
  const searchOverlay = search.closest(".dn-base-ui-canvas-overlay");
  expect(searchOverlay?.getAttribute("data-position")).toBe("top-right");
  expect(searchOverlay?.getAttribute("data-dn-padding")).toBe("none");
  expect(addLocation.closest(".dn-base-ui-canvas-overlay")).toBeNull();
  expect(search.readOnly).toBe(true);
  expect(search.form).toBeNull();

  fireEvent.click(addLocation);
  expect(screen.getByRole("button", { name: "Add location" })).toBe(
    addLocation,
  );
  const map = screen.getByRole("region", { name: "Political boundaries map" });
  expect(within(map).queryByRole("status")).toBeNull();
  const navigation = within(
    screen.getByRole("navigation", { name: "Dashboard" }),
  );
  expect(navigation.queryByRole("button", { name: "Locations" })).toBeNull();
  fireEvent.click(navigation.getByRole("button", { name: "Map" }));
  expect(document.activeElement).toBe(map);
  fireEvent.click(navigation.getByRole("button", { name: "Forecast" }));
  expect(document.activeElement).toBe(
    screen.getByRole("region", { name: "Five-day forecast" }),
  );
});

test("keeps the lower 48 frame fixed and uses the deepest theme surface", () => {
  render(<PrecipitationDashboardExample />);

  const map = screen.getByRole("img", {
    name: /Political boundaries of Canada, Mexico/,
  });
  expect(map.querySelector("foreignObject")).toBeNull();
  expect(map.getAttribute("preserveAspectRatio")).toBe("xMidYMid meet");
  const initialViewBox = map.getAttribute("viewBox");
  const [startX, startY, startWidth, startHeight] = initialViewBox!
    .split(" ")
    .map(Number);
  expect(startX).toBeCloseTo(244, 0);
  expect(startY).toBeCloseTo(532, 0);
  expect(startWidth).toBeCloseTo(841, 0);
  expect(startHeight).toBeCloseTo(540, 0);
  const zoomIn = screen.getByRole("button", { name: "Zoom in" });
  const zoomOut = screen.getByRole("button", { name: "Zoom out" });
  expect(zoomIn.closest("[data-dn-size]")?.getAttribute("data-dn-size")).toBe(
    "lg",
  );
  expect(zoomIn.hasAttribute("data-dn-size")).toBe(false);
  expect(zoomOut.hasAttribute("data-dn-size")).toBe(false);
  expect(screen.queryByRole("button", { name: "Reset map view" })).toBeNull();
  expect(zoomIn.hasAttribute("disabled")).toBe(false);
  expect(zoomOut.hasAttribute("disabled")).toBe(false);
  fireEvent.click(zoomIn);
  expect(map.getAttribute("viewBox")).toBe(initialViewBox);
  fireEvent.click(zoomOut);
  expect(map.getAttribute("viewBox")).toBe(initialViewBox);
  expect(map.closest('[data-dn-depth="-2"]')).toBeTruthy();
  const mapRegion = within(
    screen.getByRole("region", { name: "Political boundaries map" }),
  );
  fireEvent.click(
    mapRegion.getByRole("button", { name: "Find current location" }),
  );
  expect(mapRegion.queryByRole("status")).toBeNull();
  expect(map.getAttribute("viewBox")).toBe(initialViewBox);

  const scale = screen.getByRole("img", { name: /Map scale.*mi/ });
  expect(scale.getAttribute("data-dn-emphasis")).toBe("tertiary");
  expect(scale.getAttribute("data-dn-size")).toBe("xs");
});

test("shows the toolbar actions and uses native accordion item padding", () => {
  render(<PrecipitationDashboardExample />);

  const settings = screen.getByRole("button", { name: "Settings" });
  const addLocation = within(screen.getByRole("banner")).getByRole("button", {
    name: "Add location",
  });
  expect(addLocation.nextElementSibling).toBe(settings);
  expect(addLocation.getAttribute("data-dn-appearance")).toBe("filled");
  expect(addLocation.getAttribute("data-dn-emphasis")).toBe("secondary");
  expect(screen.queryByRole("button", { name: "Upgrade" })).toBeNull();
  expect(settings.textContent).toBe("");
  fireEvent.click(settings);
  expect(screen.queryByRole("dialog")).toBeNull();

  const weather = within(
    screen.getByRole("complementary", { name: "Atlanta weather" }),
  );
  const temperature = weather.getByRole("button", { name: /Temperature/ });
  expect(temperature.getAttribute("data-dn-padding")).toBe("sm");
  expect(
    temperature
      .closest(".dn-base-ui-accordion")
      ?.getAttribute("data-dn-padding"),
  ).toBe("none");
  const panel = document.getElementById(
    temperature.getAttribute("aria-controls")!,
  );
  expect(panel?.firstElementChild?.getAttribute("data-dn-padding")).toBe("sm");
  const viewport = panel?.querySelector(".dn-base-ui-scroll-area-viewport");
  expect(viewport).toBeTruthy();
  expect(viewport?.querySelector('[data-dn-emphasis="tertiary"]')).toBeTruthy();
  expect(
    weather
      .getByRole("heading", { name: "Atlanta, Georgia" })
      .closest(".dn-base-ui-scroll-area-viewport"),
  ).toBeNull();
});

test("puts the forecast after the map in a narrow preview", () => {
  let notifyResize: ResizeObserverCallback | undefined;
  const observer = { observe: vi.fn(), disconnect: vi.fn() };
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback: ResizeObserverCallback) {
        notifyResize = callback;
        return observer;
      }
    },
  );
  render(<PrecipitationDashboardExample />);

  act(() => {
    const entry = { contentRect: { width: 480 } } as ResizeObserverEntry;
    notifyResize?.([entry], observer as unknown as ResizeObserver);
  });

  const map = screen.getByRole("region", { name: "Political boundaries map" });
  const weather = screen.getByRole("complementary", {
    name: "Atlanta weather",
  });
  expect(map.compareDocumentPosition(weather)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  );
  expect(map.querySelector("svg[role='img']")?.getAttribute("height")).toBe(
    "240",
  );
  expect(map.getAttribute("data-dn-size")).toBe("lg");
  expect(
    screen.queryByRole("separator", { name: "Resize weather sidebar" }),
  ).toBeNull();
});

test("resizes the weather sidebar from the keyboard and remembers the width", () => {
  const { unmount } = render(<PrecipitationDashboardExample />);
  const map = screen.getByRole("region", { name: "Political boundaries map" });
  const weather = screen.getByRole("complementary", {
    name: "Atlanta weather",
  });
  const rail = screen.getByRole("separator", {
    name: "Resize weather sidebar",
  });
  expect(rail.getAttribute("aria-controls")).toBe(weather.id);
  const mapPane = map.parentElement!;
  expect(rail.previousElementSibling).toBe(mapPane);
  expect(mapPane.getAttribute("data-dn-size")).toBe("lg");
  expect(rail.nextElementSibling).toBe(weather);
  vi.spyOn(mapPane, "offsetWidth", "get").mockReturnValue(600);
  vi.spyOn(weather, "offsetWidth", "get").mockReturnValue(304);

  fireEvent.keyDown(rail, { key: "ArrowLeft" });
  expect(rail.parentElement?.style.gridTemplateColumns).toContain("320px");
  unmount();
  render(<PrecipitationDashboardExample />);
  expect(
    screen.getByRole("separator", { name: "Resize weather sidebar" })
      .parentElement?.style.gridTemplateColumns,
  ).toContain("320px");
  window.localStorage.removeItem(
    "density-ui:example-pane-sizes:v1:precipitation-dashboard",
  );
});
