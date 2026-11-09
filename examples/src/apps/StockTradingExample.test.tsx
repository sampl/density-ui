// @vitest-environment jsdom
import "../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import StockTradingExample from "./StockTradingExample";

test("the terminal opens with fictional stock prices and signed changes above its toolbar", () => {
  render(<StockTradingExample />);
  const ticker = screen.getByLabelText("Stock ticker");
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
  expect(within(toolbar).queryByAltText("Jordan Lee")).toBeNull();
});

test("watch list changes use semantic text colors", () => {
  render(<StockTradingExample />);
  const table = screen.getByRole("table");
  expect(table.closest(".dn-base-ui-scroll-area-horizontal")).toBeTruthy();
  expect(table.closest(".dn-base-ui-scroll-area-vertical")).toBeTruthy();
  expect(
    screen.getByRole("main").querySelector(".dn-base-ui-scroll-area"),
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
  expect(company.parentElement?.nextElementSibling?.contains(today)).toBe(true);
});
