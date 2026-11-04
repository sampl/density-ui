// @vitest-environment jsdom
import "../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import CompanyWikiExample from "./CompanyWikiExample";

test("the wiki presents a selected article in its nested page tree", () => {
  render(<CompanyWikiExample />);

  const sidebar = within(
    screen.getByRole("complementary", { name: "Wiki sidebar" }),
  );
  const favorites = within(sidebar.getByRole("group", { name: "Favorites" }));
  expect(favorites.getByText("Operating principles")).toBeTruthy();
  expect(favorites.getByText("Team directory")).toBeTruthy();
  expect(sidebar.getByText("Company handbook")).toBeTruthy();
  for (const name of [
    "Calendar",
    "Chat",
    "Notifications, unread",
    "Settings",
    "Help",
  ]) {
    expect(sidebar.getByRole("button", { name })).toBeTruthy();
  }
  expect(sidebar.getByText("Mira Chen")).toBeTruthy();
  const tree = sidebar.getByRole("treegrid", { name: "Wiki pages" });
  for (const name of ["Company", "People", "Engineering"]) {
    expect(
      within(tree).getByRole("row", { name }).getAttribute("aria-expanded"),
    ).toBe("true");
  }

  const page = within(tree).getByRole("row", {
    name: "New hire onboarding",
  });
  expect(page.getAttribute("aria-level")).toBe("3");
  expect(page.getAttribute("aria-selected")).toBe("true");
  const article = screen.getByRole("article");
  expect(
    within(article).getByText("Jordan Lee · People Operations"),
  ).toBeTruthy();
  expect(
    within(article).getByRole("heading", {
      name: "New hire onboarding",
      level: 1,
    }),
  ).toBeTruthy();
  expect(
    within(article).getByRole("heading", { name: "Your first day", level: 2 }),
  ).toBeTruthy();
});

test("the page toolbar pairs the breadcrumb with page actions", () => {
  render(<CompanyWikiExample />);

  const toolbar = screen.getByRole("group", { name: "Page toolbar" });
  const breadcrumb = within(toolbar).getByRole("navigation", {
    name: "Breadcrumb",
  });
  expect(
    within(breadcrumb)
      .getByText("New hire onboarding")
      .getAttribute("aria-current"),
  ).toBe("page");
  expect(within(toolbar).getByText("Edited 1h ago")).toBeTruthy();
  for (const name of [
    "Toggle sidebar",
    "Edit",
    "Share",
    "Add to favorites",
    "More page actions",
  ]) {
    expect(within(toolbar).getByRole("button", { name })).toBeTruthy();
  }
});
