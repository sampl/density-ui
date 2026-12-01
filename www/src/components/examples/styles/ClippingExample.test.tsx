// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import ClippingExample from "./ClippingExample";

afterEach(cleanup);

test("the clipping table has one live example for each strategy", () => {
  render(<ClippingExample />);

  const table = screen.getByRole("table", { name: "Clipping strategies" });
  expect(table.hasAttribute("data-dn-dividers")).toBe(false);
  expect(
    table.closest(".dn-base-ui-table-wrapper")?.getAttribute("data-dn-padding"),
  ).toBe("lg");
  expect(
    within(table)
      .getAllByRole("columnheader")
      .map((header) => header.textContent),
  ).toEqual(["Strategy", "Example"]);

  const strategyRows = within(table).getAllByRole("row").slice(1);
  expect(
    strategyRows.map((row) => within(row).getByRole("rowheader").textContent),
  ).toEqual([
    "Wrap",
    "Hard edge",
    "Ellipsis",
    "Scroll with a fade",
    "Clip with a fade",
    "Clip with a fade and disclosure",
  ]);
  for (const row of strategyRows) {
    expect(within(row).getByRole("cell").textContent).toBeTruthy();
  }
});

test("scrolling keeps the label on one line with horizontal fades", () => {
  render(<ClippingExample />);

  const scroll = screen.getByRole("region", { name: "Scroll with a fade" });
  const label = within(scroll).getByText(
    "Quarterly infrastructure maintenance schedule",
  );
  expect(label.getAttribute("data-dn-text-wrap")).toBe("false");
  expect(
    Array.from(scroll.querySelectorAll("[data-dn-fade-direction]"), (fade) =>
      fade.getAttribute("data-dn-fade-direction"),
    ),
  ).toEqual(["fade-out-left", "fade-out-right"]);
});

test("the plain fade clips the label without a disclosure control", () => {
  render(<ClippingExample />);

  const preview = screen.getByRole("region", { name: "Clip with a fade" });
  const label = within(preview).getByText(
    "Quarterly infrastructure maintenance schedule",
  );
  expect(label.getAttribute("data-dn-text-wrap")).toBe("false");
  expect(
    preview.querySelector('[data-dn-fade-direction="fade-out-right"]'),
  ).toBeTruthy();
  expect(within(preview).queryByRole("button")).toBeNull();
});

test("the inline disclosure wraps the clipped label and restores its fade", () => {
  render(<ClippingExample />);

  const preview = screen.getByRole("region", {
    name: "Clip with a fade and disclosure",
  });
  const readMore = within(preview).getByRole("button", { name: "Read more" });
  const controls = readMore.getAttribute("aria-controls");
  const clippedContent = document.getElementById(controls ?? "");
  const label = within(preview).getByText(
    "Quarterly infrastructure maintenance schedule",
  );
  const endFade = '[data-dn-fade-direction="fade-out-right"]';

  expect(clippedContent?.contains(label)).toBe(true);
  expect(clippedContent?.nextElementSibling).toBe(readMore);
  expect(readMore.textContent).toBe("");
  expect(readMore.getAttribute("aria-expanded")).toBe("false");
  expect(label.getAttribute("data-dn-text-wrap")).toBe("false");
  expect(clippedContent?.querySelector(endFade)).toBeTruthy();

  fireEvent.click(readMore);

  const showLess = within(preview).getByRole("button", { name: "Show less" });
  expect(showLess.getAttribute("aria-expanded")).toBe("true");
  expect(showLess.getAttribute("aria-controls")).toBe(controls);
  expect(label.getAttribute("data-dn-text-wrap")).toBe("true");
  expect(clippedContent?.querySelector(endFade)).toBeNull();

  fireEvent.click(showLess);

  expect(
    within(preview)
      .getByRole("button", { name: "Read more" })
      .getAttribute("aria-expanded"),
  ).toBe("false");
  expect(label.getAttribute("data-dn-text-wrap")).toBe("false");
  expect(clippedContent?.querySelector(endFade)).toBeTruthy();
});
