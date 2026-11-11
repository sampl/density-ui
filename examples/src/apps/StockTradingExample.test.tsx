// @vitest-environment jsdom
import "../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import StockTradingExample from "./StockTradingExample";

test("the terminal opens with fictional stock prices and signed changes above its toolbar", () => {
  render(<StockTradingExample />);
  const ticker = screen.getByLabelText("Stock ticker");
  expect(ticker.querySelector('[data-dn-gap="3xl"]')).toBeTruthy();
  expect(within(ticker).getByText("ASTER")).toBeTruthy();
  expect(within(ticker).getByText("$184.20")).toBeTruthy();
  expect(within(ticker).getByText("+1.4%")).toBeTruthy();
  expect(within(ticker).getByText("-0.6%")).toBeTruthy();
  const toolbar = screen.getByLabelText("Trading toolbar");
  expect(
    ticker.compareDocumentPosition(toolbar) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  for (const name of ["Export", "Deposit", "New order"]) {
    expect(within(toolbar).getByRole("button", { name })).toBeTruthy();
  }
  const navigation = within(toolbar).getByRole("navigation", {
    name: "Terminal navigation",
  });
  for (const name of ["Overview", "Orders", "Portfolio", "Alerts"]) {
    expect(within(navigation).getByText(name)).toBeTruthy();
  }
  expect(navigation.querySelector("svg")).toBeNull();
  expect(within(toolbar).queryByAltText("Jordan Lee")).toBeNull();
});

test("the watch list marks the current company and uses semantic change colors", () => {
  render(<StockTradingExample />);
  const watchList = screen.getByRole("complementary", { name: "Watch list" });
  const table = within(watchList).getByRole("table");
  const viewport = table.closest(".dn-base-ui-scroll-area-viewport");
  expect(viewport?.closest(".dn-base-ui-scroll-area-both")).toBeTruthy();
  expect(
    watchList.querySelectorAll(".dn-base-ui-scroll-area-viewport"),
  ).toHaveLength(1);
  expect(
    within(table).getByRole("row", { current: true }).textContent,
  ).toContain("Aster Labs");
  expect(
    screen
      .getByLabelText("Aster Labs price chart")
      .querySelector(".dn-base-ui-scroll-area"),
  ).toBe(null);
  for (const [change, color] of [
    ["+1.4%", "success"],
    ["-0.6%", "destructive"],
  ]) {
    const value = within(table).getByText(change);
    const cell = value.closest("td");
    const colorSource = value.closest("[data-dn-color]");
    expect(cell?.hasAttribute("data-dn-color")).toBe(false);
    expect(cell?.contains(colorSource)).toBe(true);
    expect(colorSource?.getAttribute("data-dn-color")).toBe(color);
  }
});

test("the watch list is raised above the inset chart column", () => {
  render(<StockTradingExample />);
  const watchList = screen.getByRole("complementary", { name: "Watch list" });
  const chartColumn = screen.getByRole("main");
  const chart = screen.getByLabelText("Aster Labs price chart");

  expect(watchList.getAttribute("data-dn-depth")).toBe("1");
  expect(chartColumn.getAttribute("data-dn-depth")).toBe("-1");
  expect(chart.getAttribute("data-dn-depth")).toBe("-1");
  expect(
    chart
      .querySelector<HTMLElement>(".dn-base-ui-fade")
      ?.style.getPropertyValue("--dn-fade-color"),
  ).toBe("var(--dn-color-depth--1)");
});

test("the chart shows the symbol below the company and the price below today's change", () => {
  render(<StockTradingExample />);
  const chart = within(screen.getByLabelText("Aster Labs price chart"));
  const company = chart.getByText("Aster Labs");
  const symbol = chart.getByText("ASTER");
  const today = chart.getByText("Today");
  const price = chart.getByText("$184.20");

  expect(company.getAttribute("data-dn-size")).toBe("lg");
  expect(company.hasAttribute("data-dn-text-title")).toBe(true);
  expect(symbol.getAttribute("data-dn-size")).toBe("sm");
  expect(symbol.classList.contains("stock-trading-chart-symbol")).toBe(true);
  expect(company.nextElementSibling).toBe(symbol);
  expect(today.parentElement?.nextElementSibling?.contains(price)).toBe(true);
  const orderActions = chart.getByRole("group", { name: "Aster Labs orders" });
  expect(company.parentElement?.nextElementSibling).toBe(orderActions);
  expect(orderActions.parentElement?.nextElementSibling?.contains(today)).toBe(
    true,
  );
  expect(
    within(orderActions).getByRole("button", { name: "Buy" }),
  ).toBeTruthy();
  expect(
    within(orderActions).getByRole("button", { name: "Sell" }),
  ).toBeTruthy();
  expect(screen.queryByRole("form", { name: "Order ticket" })).toBeNull();
});

test("market news shows recent headlines without controls and a fixed featured article", () => {
  render(<StockTradingExample />);

  const newsRegion = screen.getByRole("region", { name: "Market news" });
  const news = within(newsRegion);
  const table = news.getByRole("table");
  expect(table.hasAttribute("data-dn-row-hover")).toBe(true);
  const viewport = table.closest(".dn-base-ui-scroll-area-viewport");
  expect(viewport?.closest(".dn-base-ui-scroll-area-both")).toBeTruthy();
  expect(
    newsRegion.querySelectorAll(".dn-base-ui-scroll-area-viewport"),
  ).toHaveLength(1);
  expect(within(table).queryByRole("button")).toBeNull();
  expect(
    table.querySelector("tbody [tabindex], tbody [aria-current]"),
  ).toBeNull();

  const rows = within(table).getAllByRole("row").slice(1);
  const ages = rows.map((row) => within(row).getAllByRole("cell")[1]);
  expect(ages.map((age) => age.textContent)).toEqual([
    "1m ago",
    "12m ago",
    "28m ago",
    "55m ago",
    "1h ago",
    "2h ago",
    "4h ago",
    "7h ago",
  ]);
  expect(
    ages.map((age) => age.querySelector('[data-dn-color="success"]') !== null),
  ).toEqual([true, true, true, true, false, false, false, false]);

  const article = within(news.getByRole("article"));
  const heading = article.getByRole("heading", {
    name: "Aster expands data center routing deal",
  });
  expect(heading.nextElementSibling?.textContent).toBe("Market desk · 1m ago");
  expect(article.getByText(/Aster Labs shares moved higher/)).toBeTruthy();
  const readMore = article.getByRole("button", { name: "Read more" });
  expect(
    readMore
      .closest<HTMLElement>('[data-dn-fade-direction="fade-out-bottom"]')
      ?.style.getPropertyValue("--dn-fade-size"),
  ).toBe("7rem");
  expect(readMore.closest(".dn-base-ui-scroll-area-viewport")).toBeNull();
  expect(heading.closest(".dn-base-ui-scroll-area-viewport")).toBeNull();
});
