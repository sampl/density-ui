// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import ElectionNightExample from "./ElectionNightExample";

test("all race tabs are interactive while the presidential results stay selected", async () => {
  const user = userEvent.setup();
  render(<ElectionNightExample />);

  const raceBar = screen.getByRole("group", { name: "Election 2028" });
  expect(raceBar.children).toHaveLength(2);
  const tablist = within(raceBar).getByRole("tablist", {
    name: "Election desk",
  });
  expect(tablist.getAttribute("data-dn-tabs-style")).toBe("underline");
  const tabs = within(tablist);
  expect(
    tabs.getByRole("tab", { name: "President", selected: true }),
  ).toBeTruthy();
  for (const name of [
    "Senate",
    "House",
    "Governor",
    "Propositions",
    "Turnout",
  ]) {
    const tab = tabs.getByRole("tab", { name, selected: false });
    expect(tab.getAttribute("aria-disabled")).not.toBe("true");
    await user.click(tab);
    expect(
      tabs.getByRole("tab", { name: "President", selected: true }),
    ).toBeTruthy();
  }
  const president = tabs.getByRole("tab", { name: "President" });
  president.focus();
  await user.keyboard("{ArrowRight}");
  expect(document.activeElement).toBe(
    tabs.getByRole("tab", { name: "Senate" }),
  );
  await user.keyboard("{Enter}");
  expect(president.getAttribute("aria-selected")).toBe("true");
  expect(screen.getAllByRole("separator")).toHaveLength(2);
  expect(
    screen.getByRole("heading", {
      name: "US presidential election results",
      level: 1,
    }),
  ).toBeTruthy();
  const title = screen.getByRole("heading", { level: 1 });
  expect(title.nextElementSibling?.textContent).toBe("No winner called");
  expect(
    title.parentElement?.lastElementChild?.contains(
      screen.getByText("11:06 PM ET"),
    ),
  ).toBe(true);
  expect(title.parentElement?.getAttribute("data-dn-gap")).toBe("3xl");
  expect(screen.queryByText("7 battlegrounds to watch")).toBeNull();
  expect(screen.queryByText("U.S. presidential election")).toBeNull();
  expect(screen.queryByText("Simulation")).toBeNull();
  expect(screen.queryByText(/^Fictional candidates/)).toBeNull();
  expect(screen.queryByText("Eastern time")).toBeNull();
});

test("Log in opens its demo dialog and Subscribe stays static", async () => {
  render(<ElectionNightExample />);
  const masthead = within(
    screen.getByRole("group", { name: "The Daily Ledger" }),
  );

  fireEvent.click(masthead.getByRole("button", { name: "Subscribe" }));
  expect(screen.queryByRole("dialog")).toBeNull();

  fireEvent.click(masthead.getByRole("button", { name: "Log in" }));
  const dialog = within(screen.getByRole("dialog", { name: "Log in" }));
  expect(dialog.getByText(/This is a demo/)).toBeTruthy();
  fireEvent.click(dialog.getByRole("button", { name: "Done" }));
  await waitFor(() =>
    expect(screen.queryByRole("dialog", { name: "Log in" })).toBeNull(),
  );
});

test("the election desk lists the fixed snapshot's news in order", () => {
  render(<ElectionNightExample />);

  const desk = within(
    screen.getByRole("region", { name: "Election desk updates" }),
  );
  const heading = desk.getByRole("heading", {
    level: 2,
    name: "From the election desk",
  });
  expect(heading.parentElement?.previousElementSibling).toBe(
    desk.getByRole("separator"),
  );
  const timeline = desk.getByRole("list");
  expect(timeline.getAttribute("data-dn-size")).toBe("lg");
  expect(timeline.parentElement?.getAttribute("data-dn-emphasis")).toBe(
    "secondary",
  );
  const list = within(timeline);
  const titles = list
    .getAllByRole("heading", { level: 3 })
    .map((item) => item.textContent);

  expect(titles).toHaveLength(15);
  expect(titles[0]).toBe("West Coast calls give Ward a boost");
  expect(titles.at(-1)).toBe("Mercer wins Indiana and Kentucky");
  const first = within(list.getAllByRole("listitem")[0]);
  expect(
    first.getByRole("heading", { level: 3 }).getAttribute("data-dn-emphasis"),
  ).toBe("secondary");
  expect(first.getByText("11:04 PM")).toBeTruthy();
  expect(
    first.getByText(
      "California, Oregon and Washington add 74 electoral votes to Ward’s total.",
    ),
  ).toBeTruthy();
});

test("news category links have matching local destinations", () => {
  render(<ElectionNightExample />);
  const sections = within(screen.getByRole("group", { name: "News sections" }));
  for (const name of ["US", "World", "Culture", "Sports", "Games"]) {
    const link = sections.getByRole("link", { name });
    const destination = document.querySelector(link.getAttribute("href")!);
    expect(destination?.getAttribute("aria-label")).toBe(
      `${name} news preview`,
    );
  }
  const business = sections.getByRole("link", { name: "Business" });
  expect(business.getAttribute("href")).toBe("#election-results");
  expect(
    screen.queryByRole("region", { name: "Business news preview" }),
  ).toBeNull();
  expect(sections.queryByRole("link", { name: "Opinion" })).toBeNull();
  expect(
    screen.queryByRole("region", { name: "Opinion news preview" }),
  ).toBeNull();
});

test("the More menu opens additional local news sections", async () => {
  render(<ElectionNightExample />);
  const sections = within(screen.getByRole("group", { name: "News sections" }));
  fireEvent.click(sections.getByRole("button", { name: "More" }));
  const menu = within(await screen.findByRole("menu"));
  for (const name of ["Science", "Health", "Travel"]) {
    const item = menu.getByRole("menuitem", { name });
    expect(
      document
        .querySelector(item.getAttribute("href")!)
        ?.getAttribute("aria-label"),
    ).toBe(`${name} news preview`);
  }
});

test("party indicators and totals use dedicated blue and red colors", () => {
  render(<ElectionNightExample />);

  const legend = screen.getByRole("group", { name: "Map legend" });
  const swatches = legend.querySelectorAll("[data-dn-legend-color]");
  expect(
    Array.from(swatches, (swatch) =>
      swatch.getAttribute("data-dn-legend-color"),
    ),
  ).toEqual(["blue", "blue", "neutral", "red", "red"]);
  expect(
    Array.from(document.querySelectorAll(".election-called-stat"), (stat) =>
      stat.getAttribute("data-dn-color"),
    ),
  ).toEqual(["blue", "red"]);
  expect(
    Array.from(
      document.querySelectorAll(".election-called-stat [data-dn-font-family]"),
      (value) => value.getAttribute("data-dn-font-family"),
    ),
  ).toEqual(["default", "default"]);
  const count = within(
    screen.getByRole("group", { name: "Called electoral votes" }),
  );
  for (const [name, party] of [
    ["Elena Ward", "Democrat"],
    ["Thomas Mercer", "Republican"],
  ]) {
    const heading = count.getByRole("heading", { name });
    expect(heading.getAttribute("data-dn-font-family")).toBe("default");
    const affiliation = heading.nextElementSibling;
    expect(affiliation?.textContent).toBe(party);
    expect(
      heading
        .closest(".election-candidate-name")
        ?.querySelector(".election-called-stat"),
    ).toBeTruthy();
  }
});

test("the map labels states with postal abbreviations and no indicators", () => {
  render(<ElectionNightExample />);

  const map = screen.getByRole("group", { name: "Presidential results map" });
  const labeled = [];
  const unlabeled = [];

  for (const state of within(map).getAllByRole("button")) {
    const code = state.getAttribute("data-state-code");
    const label = state.querySelector("foreignObject");
    if (!label) {
      unlabeled.push(code);
      continue;
    }

    expect(label.getAttribute("aria-hidden")).toBe("true");
    expect(
      label.querySelector(".dn-base-ui-map-marker-label")?.textContent,
    ).toBe(code);
    expect(label.querySelector(".dn-base-ui-map-marker-indicator")).toBeNull();
    labeled.push(code);
  }

  expect(labeled).toHaveLength(47);
  expect(unlabeled.sort()).toEqual(["DC", "DE", "NJ", "RI"]);
});

test("the map reveals state vote counts and precincts on hover and keyboard focus", () => {
  render(<ElectionNightExample />);

  const map = screen.getByRole("group", { name: "Presidential results map" });
  const mapPanel = screen.getByRole("region", {
    name: "State-by-state results",
  });
  expect(mapPanel.hasAttribute("data-dn-border")).toBe(false);
  expect(map.closest(".election-map-plot")?.getAttribute("data-dn-depth")).toBe(
    "0",
  );
  expect(within(mapPanel).queryByRole("heading")).toBeNull();
  expect(within(mapPanel).queryByText("Select a state for details")).toBeNull();
  expect(within(map).getAllByRole("button")).toHaveLength(51);

  const pennsylvania = within(map).getByRole("button", {
    name: /^Pennsylvania/,
  });
  fireEvent.mouseEnter(pennsylvania);
  const details = screen.getByRole("region", { name: "Pennsylvania results" });
  const voteTable = within(details).getByRole("table");
  expect(
    voteTable
      .closest(".dn-base-ui-table-wrapper")
      ?.getAttribute("data-dn-padding"),
  ).toBe("sm");
  expect(voteTable.hasAttribute("data-dn-dividers")).toBe(true);
  expect(voteTable.querySelector(".dn-base-ui-avatar")).toBeNull();
  expect(document.querySelectorAll(".election-portrait")).toHaveLength(2);
  const ward = within(voteTable).getByRole("row", { name: /Ward/ });
  expect(within(ward).getByText("49.8%")).toBeTruthy();
  const shareBar = ward.querySelector("svg.election-share-bar");
  expect(shareBar?.getAttribute("viewBox")).toBe("0 0 100 10");
  expect(Number(shareBar?.lastElementChild?.getAttribute("width"))).toBeCloseTo(
    49.8,
    1,
  );
  expect(
    within(screen.getByRole("group", { name: "Map legend" })).getByText(
      "Ward leads",
    ),
  ).toBeTruthy();
  expect(
    within(details)
      .getByText(/precincts reporting/)
      .getAttribute("data-dn-emphasis"),
  ).toBe("tertiary");
  expect(within(details).getByText("Ward leads")).toBeTruthy();
  const outline = map.lastElementChild;
  expect(outline?.getAttribute("pointer-events")).toBe("none");
  expect(outline?.firstElementChild?.getAttribute("d")).toBe(
    pennsylvania.firstElementChild?.getAttribute("d"),
  );

  fireEvent.mouseLeave(pennsylvania);
  expect(
    screen.queryByRole("region", { name: "Pennsylvania results" }),
  ).toBeNull();
  expect(outline?.isConnected).toBe(false);
  fireEvent.focus(pennsylvania);
  expect(
    screen.getByRole("region", { name: "Pennsylvania results" }),
  ).toBeTruthy();
});

test("the fixed snapshot shows called votes separately from forecast odds", () => {
  render(<ElectionNightExample />);

  const count = screen.getByRole("group", { name: "Called electoral votes" });
  const forecast = screen.getByRole("region", { name: "Chance of winning" });
  expect(forecast.firstElementChild?.getAttribute("data-dn-padding")).toBe(
    "lg",
  );
  expect(forecast.lastElementChild?.getAttribute("data-dn-padding")).toBe("lg");
  expect(count.querySelector(".election-portrait")).toBeNull();
  expect(within(forecast).queryByText("Forecast")).toBeNull();
  const portraits = forecast.querySelectorAll(".election-portrait");
  expect(portraits).toHaveLength(2);
  const portraitRow = portraits[0].parentElement;
  expect(portraits[1].parentElement).toBe(portraitRow);
  expect(portraitRow?.getAttribute("data-dn-justify")).toBe("between");
  expect(portraitRow?.nextElementSibling?.firstElementChild?.textContent).toBe(
    "Ward 63%Mercer 37%",
  );
  const forecastMeter = within(forecast).getByRole("meter", {
    name: "Candidate forecast odds",
  });
  expect(forecastMeter.getAttribute("aria-valuetext")).toBe(
    "Ward 63%, Mercer 37%",
  );
  expect(
    Array.from(
      forecastMeter.querySelectorAll("[data-dn-meter-amount]"),
      (fill) => fill.getAttribute("data-dn-meter-amount"),
    ),
  ).toEqual(["63", "37"]);
  expect(screen.queryByRole("slider")).toBeNull();
  expect(screen.getByText("11:06 PM ET").getAttribute("data-dn-emphasis")).toBe(
    "tertiary",
  );
  expect(screen.queryByText(/^As of /)).toBeNull();
  const winningThreshold = within(count).getByText("270 to win");
  expect(winningThreshold.previousElementSibling?.textContent).toBe(
    "124 uncalled",
  );
  expect(winningThreshold.getAttribute("data-dn-emphasis")).toBe("tertiary");
  const popularVote = within(count).getByRole("group", {
    name: "Popular vote",
  });
  expect(popularVote.previousElementSibling).toBe(
    count.querySelector(".election-meter"),
  );
  for (const result of [
    "63,720,812 votes (49.5%)",
    "62,986,290 votes (48.9%)",
  ]) {
    const summary = within(popularVote).getByText(result);
    expect(summary.getAttribute("data-dn-emphasis")).toBe("tertiary");
    expect(summary.getAttribute("data-dn-size")).toBe("2xs");
  }
  expect(within(count).queryByText("Called for Ward")).toBeNull();
  expect(within(count).queryByText("Called for Mercer")).toBeNull();
  expect(
    within(forecast)
      .getByText("Model estimate based on returns and pre-election polls.")
      .getAttribute("data-dn-emphasis"),
  ).toBe("tertiary");
});

test("zoom in and zoom out change the canvas view in bounded steps", () => {
  render(<ElectionNightExample />);
  const map = screen.getByRole("group", { name: "Presidential results map" });
  const original = map.getAttribute("viewBox");
  fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
  const zoomed = map.getAttribute("viewBox");
  expect(zoomed).not.toBe(original);
  fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
  expect(map.getAttribute("viewBox")).not.toBe(zoomed);
  fireEvent.click(screen.getByRole("button", { name: "Zoom out" }));
  expect(map.getAttribute("viewBox")).toBe(zoomed);
  const zoomOut = screen.getByRole("button", { name: "Zoom out" });
  fireEvent.click(zoomOut);
  expect(map.getAttribute("viewBox")).toBe(original);
  expect((zoomOut as HTMLButtonElement).disabled).toBe(true);
  expect(screen.queryByRole("button", { name: "Fit map" })).toBeNull();
});

test("the map has a static expand control styled like the zoom controls", () => {
  render(<ElectionNightExample />);
  const expand = screen.getByRole("button", { name: "Expand map" });
  const expandOverlay = expand.closest(".dn-base-ui-canvas-overlay");
  const zoomGroup = screen.getByRole("group", { name: "Map zoom" });
  const zoomOverlay = zoomGroup.closest(".dn-base-ui-canvas-overlay");
  expect(expandOverlay?.getAttribute("data-position")).toBe("top-right");
  expect(zoomOverlay?.getAttribute("data-position")).toBe("bottom-right");
  for (const overlay of [expandOverlay, zoomOverlay]) {
    expect(overlay?.getAttribute("data-dn-padding")).toBe("none");
  }
  for (const button of within(zoomGroup).getAllByRole("button")) {
    for (const prop of ["appearance", "emphasis", "radius", "size"]) {
      expect(button.getAttribute(`data-dn-${prop}`)).toBe(
        expand.getAttribute(`data-dn-${prop}`),
      );
    }
  }

  const plot = expand.closest(".election-map-plot")!;
  const requestFullscreen = vi.fn();
  Object.defineProperty(plot, "requestFullscreen", {
    value: requestFullscreen,
  });
  fireEvent.click(expand);
  expect(requestFullscreen).not.toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Expand map" })).toBe(expand);
  expect(screen.queryByText("Statewide presidential returns")).toBeNull();
});

test("the state returns follow the forecast in closest-race order", () => {
  render(<ElectionNightExample />);

  const forecast = screen.getByRole("region", { name: "Chance of winning" });
  const allStates = screen.getByRole("region", { name: "All states" });
  expect(forecast.getAttribute("data-dn-depth")).toBe("1");
  for (const region of [
    allStates,
    screen.getByRole("region", { name: "Election desk updates" }),
  ]) {
    expect(region.hasAttribute("data-dn-depth")).toBe(false);
    expect(region.hasAttribute("data-dn-border")).toBe(false);
  }
  expect(forecast.nextElementSibling).toBe(allStates);
  expect(screen.queryByRole("heading", { name: "Popular vote" })).toBeNull();
  expect(within(allStates).queryByRole("heading")).toBeNull();
  expect(within(allStates).queryByText("38 of 51 races called")).toBeNull();

  const table = within(allStates).getByRole("table", { name: "State returns" });
  const rows = within(table).getAllByRole("row").slice(1);
  expect(rows).toHaveLength(50);
  const names = rows.map(
    (row) => within(row).getByRole("rowheader").textContent,
  );
  expect(new Set(names).size).toBe(50);
  expect(names.slice(0, 7).map((name) => name?.replace(/\d+ EV$/, ""))).toEqual(
    [
      "Wisconsin",
      "Pennsylvania",
      "Nevada",
      "North Carolina",
      "Michigan",
      "Georgia",
      "Arizona",
    ],
  );
  expect(names.at(-1)).toContain("Hawaii");
  expect(names.some((name) => name?.includes("District of Columbia"))).toBe(
    false,
  );

  const margins = rows.slice(0, -1).map((row) => {
    const margin = within(row).getAllByRole("cell")[0].textContent;
    return Number(margin?.split("+")[1]);
  });
  expect(margins).toEqual([...margins].sort((a, b) => a - b));

  expect(within(rows.at(-1)!).getByText("—")).toBeTruthy();
});

test("state rows reveal results on hover and state names provide keyboard access", async () => {
  const user = userEvent.setup();
  render(<ElectionNightExample />);
  const panelElement = screen.getByRole("region", {
    name: "All states",
  });
  const panel = within(panelElement);
  const table = panel.getByRole("table", { name: "State returns" });
  const row = within(table).getByRole("row", { name: /^Pennsylvania/ });
  const rowHeader = within(row).getByRole("rowheader", {
    name: /^Pennsylvania/,
  });
  const stateName = within(rowHeader).getByRole("button", {
    name: "Pennsylvania",
  });
  expect(rowHeader.getAttribute("scope")).toBe("row");
  expect(row.hasAttribute("tabindex")).toBe(false);
  expect(stateName.tabIndex).toBe(0);
  const viewport = panelElement.closest(".dn-base-ui-scroll-area-viewport");
  expect(viewport).not.toBeNull();
  expect(table.closest(".dn-base-ui-scroll-area-viewport")).toBe(viewport);
  expect(
    panel.queryByRole("region", { name: "Pennsylvania results" }),
  ).toBeNull();
  fireEvent.mouseEnter(row);
  const details = panel.getByRole("region", { name: "Pennsylvania results" });
  expect(within(details).getByText("49.8%")).toBeTruthy();
  expect(stateName.getAttribute("aria-details")).toBe(details.id);
  fireEvent.mouseLeave(row);
  expect(details.isConnected).toBe(false);
  expect(stateName.hasAttribute("aria-details")).toBe(false);

  act(() => stateName.focus());
  expect(document.activeElement).toBe(stateName);
  expect(stateName.getAttribute("aria-details")).toBe(
    panel.getByRole("region", { name: "Pennsylvania results" }).id,
  );
  await user.keyboard("{Escape}");
  expect(
    panel.queryByRole("region", { name: "Pennsylvania results" }),
  ).toBeNull();
  expect(document.activeElement).toBe(stateName);
  expect(stateName.hasAttribute("aria-details")).toBe(false);
  await user.keyboard("{Enter}");
  expect(stateName.getAttribute("aria-details")).toBe(
    panel.getByRole("region", { name: "Pennsylvania results" }).id,
  );
  await user.tab();
  expect(stateName.hasAttribute("aria-details")).toBe(false);
  expect(
    panel.queryByRole("region", { name: "Pennsylvania results" }),
  ).toBeNull();
});

test("the all-states panel keeps one mode selected for pointer and keyboard input", async () => {
  const user = userEvent.setup();
  render(<ElectionNightExample />);

  const view = within(
    screen.getByRole("group", { name: "State results view" }),
  );
  const results = view.getByRole("button", { name: "Results", pressed: true });
  const polls = view.getByRole("button", { name: "Polls", pressed: false });
  const reporting = screen.getByRole("progressbar", {
    name: "Pennsylvania precincts reporting",
  });
  expect(reporting.getAttribute("aria-valuenow")).toBe("72");
  expect(within(reporting.closest("td")!).getByText("72%")).toBeTruthy();

  await user.click(polls);
  expect(polls.getAttribute("aria-pressed")).toBe("true");
  expect(results.getAttribute("aria-pressed")).toBe("false");
  const pollingTable = within(
    screen.getByRole("table", { name: "Pre-election polling averages" }),
  );
  expect(
    pollingTable.getByRole("columnheader", { name: "Polling avg." }),
  ).toBeTruthy();
  expect(
    pollingTable.getByRole("rowheader", { name: "Pennsylvania" }),
  ).toBeTruthy();
  expect(pollingTable.getAllByRole("rowheader")).toHaveLength(50);
  const alabama = pollingTable.getByRole("row", { name: /^Alabama/ });
  expect(within(alabama).getByText("—")).toBeTruthy();
  expect(screen.queryByRole("progressbar")).toBeNull();

  await user.click(polls);
  expect(polls.getAttribute("aria-pressed")).toBe("true");
  await user.keyboard("{ArrowLeft}");
  expect(document.activeElement).toBe(results);
  await user.keyboard(" ");
  expect(results.getAttribute("aria-pressed")).toBe("true");
  expect(polls.getAttribute("aria-pressed")).toBe("false");
  expect(screen.getByRole("table", { name: "State returns" })).toBeTruthy();
});

test("every polling row has a stable, scrubbable synthetic trend", () => {
  render(<ElectionNightExample />);
  const polls = screen.getByRole("button", { name: "Polls" });
  const results = screen.getByRole("button", { name: "Results" });
  expect(screen.queryByRole("columnheader", { name: "Trend" })).toBeNull();
  fireEvent.click(polls);

  const table = within(
    screen.getByRole("table", { name: "Pre-election polling averages" }),
  );
  expect(table.getByRole("columnheader", { name: "Trend" })).toBeTruthy();
  expect(
    table.getAllByRole("img", { name: /synthetic polling trend/ }),
  ).toHaveLength(50);
  const getPennsylvaniaChart = () =>
    screen.getByRole("img", { name: /^Pennsylvania synthetic polling trend/ });
  const chart = getPennsylvaniaChart();
  const scrubber = chart.querySelector(".dn-base-ui-chart-scrubber")!;
  const plot = scrubber.parentElement!.querySelector(":scope > rect")!;
  const lastPosition = scrubber.getAttribute("cx");
  const line = chart.querySelector(".dn-base-ui-chart-line")?.getAttribute("d");

  fireEvent.mouseMove(plot, { clientX: 1, clientY: 8 });
  expect(scrubber.getAttribute("cx")).not.toBe(lastPosition);
  const row = within(chart.closest("tr")!);
  expect(row.getByRole("status").textContent).toContain("28 days before");
  fireEvent.mouseLeave(plot);

  const lastPoint = within(chart).getByRole("img", {
    name: "1 day before: 0.8",
  });
  fireEvent.focus(lastPoint);
  expect(row.getByRole("status").textContent).toContain("1 day before");

  fireEvent.click(results);
  expect(screen.queryByRole("columnheader", { name: "Trend" })).toBeNull();
  fireEvent.click(polls);
  expect(
    getPennsylvaniaChart()
      .querySelector(".dn-base-ui-chart-line")
      ?.getAttribute("d"),
  ).toBe(line);
});
