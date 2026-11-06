// @vitest-environment jsdom
import "../../src/react/test/setup";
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
});

test("watch list changes use shared semantic cell backgrounds and text", () => {
  render(<StockTradingExample />);
  const table = screen.getByRole("table");
  expect(
    within(table)
      .getByText("+1.4%")
      .closest("td")
      ?.getAttribute("data-dn-color"),
  ).toBe("success");
  expect(
    within(table)
      .getByText("-0.6%")
      .closest("td")
      ?.getAttribute("data-dn-color"),
  ).toBe("destructive");
});
