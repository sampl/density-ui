// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import WebBrowserExample from "./WebBrowserExample";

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
