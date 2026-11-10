// @vitest-environment jsdom
import "../../../src/react/test/setup";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import ElectionNightExample from "./ElectionNightExample";

test("all race tabs are interactive while the presidential results stay selected", async () => {
  const user = userEvent.setup();
  render(<ElectionNightExample />);

  const tablist = screen.getByRole("tablist", { name: "Election desk" });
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
  expect(screen.getByRole("separator")).toBeTruthy();
  expect(
    screen.getByRole("heading", {
      name: "US presidential election results",
      level: 1,
    }),
  ).toBeTruthy();
  expect(screen.queryByText("U.S. presidential election")).toBeNull();
  expect(screen.queryByText("Simulation")).toBeNull();
  expect(screen.queryByText(/^Fictional candidates/)).toBeNull();
  expect(screen.queryByText("Eastern time")).toBeNull();
});

test("the newspaper actions open and close local demo dialogs", async () => {
  render(<ElectionNightExample />);
  const masthead = within(
    screen.getByRole("group", { name: "The Daily Ledger" }),
  );

  for (const action of ["Log in", "Subscribe"]) {
    fireEvent.click(masthead.getByRole("button", { name: action }));
    const dialog = within(screen.getByRole("dialog", { name: action }));
    expect(dialog.getByText(/This is a demo/)).toBeTruthy();
    fireEvent.click(dialog.getByRole("button", { name: "Done" }));
    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: action })).toBeNull(),
    );
  }
});

test("news category links have matching local destinations", () => {
  render(<ElectionNightExample />);
  const sections = within(screen.getByRole("group", { name: "News sections" }));
  for (const name of ["US", "World", "Culture", "Sports", "Opinion", "Games"]) {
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

test("the map reveals state vote counts and precincts on hover and keyboard focus", () => {
  render(<ElectionNightExample />);

  const map = screen.getByRole("group", { name: "Presidential results map" });
  expect(within(map).getAllByRole("button")).toHaveLength(51);

  const pennsylvania = within(map).getByRole("button", {
    name: /^Pennsylvania/,
  });
  fireEvent.mouseEnter(pennsylvania);
  const details = screen.getByRole("region", { name: "Pennsylvania results" });
  const voteTable = within(details).getByRole("table");
  expect(voteTable.getAttribute("data-dn-cell-padding")).toBe("sm");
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
  expect(within(details).getByText(/precincts reporting/)).toBeTruthy();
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

test("snapshot navigation updates called votes separately from forecast odds", () => {
  render(<ElectionNightExample />);

  const count = screen.getByRole("group", { name: "Called electoral votes" });
  const forecast = screen.getByRole("region", { name: "Chance of winning" });
  const initialCount = count.textContent;
  const initialForecast = forecast.textContent;
  const slider = screen.getByRole("slider", { name: "Election update" });
  expect(screen.getByText("As of 11:06 PM ET")).toBeTruthy();
  expect(within(count).getByText("270 to win")).toBeTruthy();

  fireEvent.keyDown(slider, { key: "End" });
  expect(count.textContent).not.toBe(initialCount);
  expect(forecast.textContent).not.toBe(initialForecast);
  expect(screen.getByText("No winner called")).toBeTruthy();
  expect(screen.getByText("As of 11:28 PM ET")).toBeTruthy();

  fireEvent.keyDown(slider, { key: "ArrowLeft" });
  expect(count.textContent).toBe(initialCount);
  fireEvent.keyDown(slider, { key: "Home" });
  expect(screen.getByText("As of 10:46 PM ET")).toBeTruthy();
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

test("the map offers expand and exit when native fullscreen is unavailable", () => {
  render(<ElectionNightExample />);
  const expand = screen.getByRole("button", {
    name: "Expand map to fullscreen",
  });
  const fullscreenOverlay = expand.closest(".dn-base-ui-canvas-overlay");
  const zoomGroup = screen.getByRole("group", { name: "Map zoom" });
  const zoomOverlay = zoomGroup.closest(".dn-base-ui-canvas-overlay");
  expect(fullscreenOverlay?.getAttribute("data-position")).toBe("top-right");
  expect(zoomOverlay?.getAttribute("data-position")).toBe("bottom-right");
  for (const overlay of [fullscreenOverlay, zoomOverlay]) {
    expect(overlay?.getAttribute("data-dn-padding")).toBe("false");
  }
  for (const button of within(zoomGroup).getAllByRole("button")) {
    expect(button.getAttribute("data-dn-size")).toBe(
      expand.getAttribute("data-dn-size"),
    );
  }
  fireEvent.click(expand);
  const exit = screen.getByRole("button", { name: "Exit fullscreen" });
  fireEvent.keyDown(exit, { key: "Escape" });
  expect(
    screen.getByRole("button", { name: "Expand map to fullscreen" }),
  ).toBeTruthy();
});

test("battleground rows reveal shared state results on hover and focus", () => {
  render(<ElectionNightExample />);
  const panel = within(
    screen.getByRole("region", { name: "Battleground states" }),
  );
  const row = panel.getByRole("row", { name: /^Pennsylvania/ });
  expect(
    panel.queryByRole("region", { name: "Pennsylvania results" }),
  ).toBeNull();
  fireEvent.mouseEnter(row);
  const details = panel.getByRole("region", { name: "Pennsylvania results" });
  expect(within(details).getByText("49.8%")).toBeTruthy();
  expect(row.getAttribute("aria-details")).toBe(details.id);
  fireEvent.mouseLeave(row);
  expect(details.isConnected).toBe(false);
  fireEvent.focus(row);
  expect(
    panel.getByRole("region", { name: "Pennsylvania results" }),
  ).toBeTruthy();
  fireEvent.keyDown(row, { key: "Escape" });
  expect(
    panel.queryByRole("region", { name: "Pennsylvania results" }),
  ).toBeNull();
});

test("the battleground panel keeps one mode selected for pointer and keyboard input", async () => {
  const user = userEvent.setup();
  render(<ElectionNightExample />);

  const view = within(screen.getByRole("group", { name: "Battleground view" }));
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
  expect(
    screen.getByRole("table", { name: "Pre-election polling averages" }),
  ).toBeTruthy();
  expect(screen.queryByRole("progressbar")).toBeNull();

  await user.click(polls);
  expect(polls.getAttribute("aria-pressed")).toBe("true");
  await user.keyboard("{ArrowLeft}");
  expect(document.activeElement).toBe(results);
  await user.keyboard(" ");
  expect(results.getAttribute("aria-pressed")).toBe("true");
  expect(polls.getAttribute("aria-pressed")).toBe("false");
  expect(
    screen.getByRole("table", { name: "Battleground returns" }),
  ).toBeTruthy();
});
