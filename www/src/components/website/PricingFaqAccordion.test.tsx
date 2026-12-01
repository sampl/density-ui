// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import PricingFaqAccordion from "./PricingFaqAccordion";

afterEach(cleanup);

test("visitors can read the commercial license restriction in the pricing FAQ", async () => {
  render(<PricingFaqAccordion showComparisonLink />);
  const question = screen.getByRole("button", {
    name: "Are there any restrictions on the commercial license?",
  });
  expect(question.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(question);
  expect(
    await screen.findByText(
      "The commercial license has no restrictions except that you cannot resell Density as a design system.",
    ),
  ).toBeTruthy();
  expect(question.getAttribute("aria-expanded")).toBe("true");
  expect(
    screen.getByRole("button", { name: "Why not just vibe code our UI?" }),
  ).toBeTruthy();
});

test("the free design kit question opens the existing explanation and comparison link", async () => {
  render(<PricingFaqAccordion showComparisonLink />);
  const question = screen.getByRole("button", {
    name: "Why use Density instead of a free design kit?",
  });
  fireEvent.click(question);
  expect(await screen.findByText(/Density is not for everyone/)).toBeTruthy();
  expect(
    screen.getByRole("link", { name: "comparison page" }).getAttribute("href"),
  ).toBe("/compare-design-systems/");
  expect(question.getAttribute("aria-expanded")).toBe("true");
});
