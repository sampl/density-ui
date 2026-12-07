// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import MapExplorerExample from "./MapExplorerExample";

test("saved place tabs keep normal control padding inside the sidebar", () => {
  render(<MapExplorerExample />);
  const list = screen.getByRole("tablist", { name: "Places" });
  for (const tab of within(list).getAllByRole("tab")) {
    expect(tab.getAttribute("data-dn-padding")).toBe("md");
  }
  expect(
    within(list).getByRole("tab", { name: "Saved", selected: true }),
  ).toBeTruthy();
});
