// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import CompanyWikiExample from "./CompanyWikiExample";

test("article prose shares the header inset without removing list indentation", () => {
  const contentStyles = readFileSync(
    "../src/react/components/Content/Content.css",
    "utf8",
  );
  const wikiStyles = readFileSync(
    "./src/apps/company-wiki/company-wiki.css",
    "utf8",
  );
  render(
    <>
      <style>{contentStyles + wikiStyles}</style>
      <CompanyWikiExample />
    </>,
  );
  const article = screen.getByRole("article");
  const title = within(article).getByRole("heading", {
    name: "New hire onboarding",
    level: 1,
  });
  const intro = within(article).getByText(/^Welcome to Aster!/);
  expect(getComputedStyle(article).rowGap).toBe(
    "calc(var(--dn-layout-gap) * 4)",
  );
  expect(getComputedStyle(within(article).getByText("🙌")).fontSize).toBe(
    "calc(var(--dn-size-current-font) * 1.5)",
  );
  for (const element of [title, intro]) {
    const prose = element.closest(".dn-base-ui-content")!;
    expect(getComputedStyle(prose).paddingInline).toBe("0");
  }
  for (const list of article.querySelectorAll("ol, ul")) {
    expect(getComputedStyle(list).paddingInlineStart).toBe("4ch");
  }
});

test("the wiki presents a selected article in its nested page tree", () => {
  render(<CompanyWikiExample />);

  const sidebar = within(
    screen.getByRole("complementary", { name: "Wiki sidebar" }),
  );
  const scrollViewport = ".dn-base-ui-scroll-area-viewport";
  const header = sidebar.getByRole("group", { name: "Wiki sidebar header" });
  expect(
    within(header).getByRole("searchbox", { name: "Search wiki" }),
  ).toBeTruthy();
  expect(header.closest(scrollViewport)).toBeNull();
  const favoritesGroup = sidebar.getByRole("group", { name: "Favorites" });
  const favorites = within(favoritesGroup);
  expect(favorites.getByText("Operating principles")).toBeTruthy();
  expect(favorites.getByText("Team directory")).toBeTruthy();
  expect(favorites.getAllByRole("listitem")).toHaveLength(4);
  const calendar = sidebar.getByRole("button", { name: "Calendar" });
  const help = sidebar.getByRole("button", { name: "Help" });
  expect(sidebar.queryByRole("button", { name: "Toggle sidebar" })).toBeNull();
  const notifications = sidebar.getByRole("button", {
    name: "Notifications, unread",
  });
  expect(calendar.nextElementSibling).toBe(help);
  for (const button of [calendar, help, notifications]) {
    expect(button.getAttribute("data-dn-emphasis")).toBe("tertiary");
    expect(button.getAttribute("data-dn-appearance")).toBe("ghost");
  }
  expect(sidebar.getByRole("button", { name: "Settings" })).toBeTruthy();
  expect(sidebar.queryByRole("button", { name: "Chat" })).toBeNull();
  const footer = sidebar.getByRole("group", { name: "Wiki sidebar footer" });
  expect(within(footer).getByRole("button", { name: "Acme" })).toBeTruthy();
  expect(within(footer).queryByRole("img", { name: "Mira Chen" })).toBeNull();
  expect(within(footer).queryByText("Mira Chen")).toBeNull();
  expect(footer.contains(calendar)).toBe(true);
  expect(footer.closest(scrollViewport)).toBeNull();
  const tree = sidebar.getByRole("treegrid", { name: "Wiki pages" });
  expect(
    tree.querySelector(".dn-base-ui-tree-row")?.getAttribute("data-dn-size"),
  ).toBe("sm");
  const body = tree.closest(scrollViewport);
  expect(body).toBeTruthy();
  expect(favoritesGroup.closest(scrollViewport)).toBe(body);
  const scrollArea = body!.closest(".dn-base-ui-scroll-area")!;
  const fades = scrollArea.querySelectorAll(".dn-base-ui-scroll-area-fade");
  expect(fades).toHaveLength(2);
  for (const fade of fades) {
    expect(
      (fade as HTMLElement).style.getPropertyValue("--dn-fade-color"),
    ).toBe("var(--dn-color-depth--1)");
  }
  const pageRows = within(tree).getAllByRole("row");
  expect(pageRows).toHaveLength(28);
  const favoriteEmphasis = favorites
    .getByText("Operating principles")
    .closest(".dn-base-ui-list-item")
    ?.getAttribute("data-dn-emphasis");
  expect(favoriteEmphasis).toBe("secondary");
  for (const row of favoritesGroup.querySelectorAll(".dn-base-ui-list-item")) {
    expect(row.getAttribute("data-dn-emphasis")).toBe(favoriteEmphasis);
  }
  for (const row of pageRows) {
    expect(
      row.closest(".dn-base-ui-tree")?.getAttribute("data-dn-padding"),
    ).toBe("lg");
    expect(
      row
        .querySelector(".dn-base-ui-tree-row")
        ?.getAttribute("data-dn-emphasis"),
    ).toBe(favoriteEmphasis);
  }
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
  const intro = within(article).getByText(/^Welcome to Aster!/);
  expect(intro.parentElement?.previousElementSibling?.textContent).toContain(
    "Jordan Lee",
  );
  expect(intro.parentElement?.firstElementChild).toBe(intro);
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

test("the workspace button has a compact logo avatar in the sidebar footer", () => {
  render(<CompanyWikiExample />);
  const footer = screen.getByRole("group", { name: "Wiki sidebar footer" });
  const workspace = within(footer).getByRole("button", { name: "Acme" });
  expect(workspace.getAttribute("data-dn-emphasis")).toBe("tertiary");
  expect(screen.queryByRole("combobox")).toBeNull();
  expect(workspace.querySelector(".dn-base-ui-button-chevron")).toBeNull();
  const avatar = workspace.querySelector(".dn-base-ui-avatar")!;
  expect(avatar.getAttribute("data-dn-size")).toBe("2xs");
});

test("search shares a row with notifications and fills its remaining space", () => {
  render(<CompanyWikiExample />);
  const header = screen.getByRole("group", { name: "Wiki sidebar header" });
  const search = within(header).getByRole("searchbox", { name: "Search wiki" });
  const frame = search.closest(".dn-base-ui-input-frame")!;
  expect(frame.querySelector(".dn-base-ui-input-frame-slot svg")).toBeTruthy();
  const searchTrack = frame.parentElement!;
  expect(searchTrack.getAttribute("data-dn-flex")).toBe("fill");
  expect(searchTrack.parentElement?.getAttribute("data-dn-orientation")).toBe(
    "horizontal",
  );
  expect(
    searchTrack.nextElementSibling?.contains(
      within(header).getByRole("button", { name: "Notifications, unread" }),
    ),
  ).toBe(true);
  for (const label of ["Favorites", "Pages"]) {
    expect(screen.getByText(label).getAttribute("data-dn-emphasis")).toBe(
      "tertiary",
    );
  }
});

test("the page toolbar pairs the breadcrumb with page actions", () => {
  render(<CompanyWikiExample />);

  const toolbar = screen.getByRole("group", { name: "Page toolbar" });
  const breadcrumb = within(toolbar).getByRole("navigation", {
    name: "Breadcrumb",
  });
  const sidebarToggle = within(toolbar).getByRole("button", {
    name: "Toggle sidebar",
  });
  expect(sidebarToggle.nextElementSibling).toBe(breadcrumb);
  expect(sidebarToggle.getAttribute("data-dn-emphasis")).toBe("tertiary");
  expect(sidebarToggle.getAttribute("data-dn-appearance")).toBe("ghost");
  expect(
    within(breadcrumb)
      .getByText("New hire onboarding")
      .getAttribute("aria-current"),
  ).toBe("page");
  expect(within(toolbar).getByText("Edited 1h ago")).toBeTruthy();
  for (const name of [
    "Edit",
    "Share",
    "Add to favorites",
    "More page actions",
  ]) {
    expect(within(toolbar).getByRole("button", { name })).toBeTruthy();
  }
});
