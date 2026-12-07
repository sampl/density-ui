// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import WebBrowserExample from "./WebBrowserExample";

test("browser tabs keep internal padding inside the existing chrome inset", () => {
  render(<WebBrowserExample />);
  const list = screen.getByRole("tablist", { name: "Browser tabs" });
  expect(list.closest(".document-tab-strip")).toBeTruthy();
  for (const tab of within(list).getAllByRole("tab")) {
    expect(tab.getAttribute("data-dn-padding")).toBe("md");
  }
  expect(within(list).getByRole("button", { name: "Close" })).toBeTruthy();
});

test("the new-tab page sits one depth below the window while navigation keeps its base surface", () => {
  render(<WebBrowserExample />);
  expect(
    screen
      .getByRole("region", { name: "Web browser example" })
      .getAttribute("data-dn-depth"),
  ).toBe("-1");
  expect(
    screen
      .getByRole("toolbar", { name: "Browser navigation" })
      .getAttribute("data-dn-depth"),
  ).toBe("0");
  expect(
    screen
      .getByRole("main", { name: "New tab page" })
      .getAttribute("data-dn-depth"),
  ).toBe("-2");
  const navigation = screen.getByRole("toolbar", {
    name: "Browser navigation",
  });
  const divider = screen.getByRole("separator");
  expect(navigation.nextElementSibling).toBe(divider);
  expect(divider.nextElementSibling).toBe(
    screen.getByRole("main", { name: "New tab page" }),
  );
});
