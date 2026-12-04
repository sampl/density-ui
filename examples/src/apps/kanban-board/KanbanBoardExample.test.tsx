// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import KanbanBoardExample from "./KanbanBoardExample";

test("workflow columns omit vertical separators beside the lighter sidebar", () => {
  const { container } = render(<KanbanBoardExample />);
  expect(
    screen
      .getByRole("complementary", { name: "Project workspace" })
      .getAttribute("data-dn-depth"),
  ).toBe("1");
  const board = container.querySelector(".kanban-board")!;
  expect(board.querySelectorAll(":scope > .kanban-column")).toHaveLength(4);
  expect(board.querySelector('[role="separator"]')).toBeNull();
});

test("sidebar navigation keeps small text with larger padding and Board current", () => {
  render(<KanbanBoardExample />);
  const sidebar = within(
    screen.getByRole("complementary", { name: "Project workspace" }),
  );
  expect(sidebar.getAllByRole("navigation")).toHaveLength(5);
  const current = sidebar.getByRole("button", { name: "Board" });
  expect(current.getAttribute("aria-current")).toBe("page");
  for (const navigation of sidebar.getAllByRole("navigation")) {
    expect(navigation.getAttribute("data-dn-orientation")).toBe("vertical");
    for (const item of within(navigation).getAllByRole("button")) {
      expect(item.getAttribute("data-dn-size")).toBe("sm");
      expect(item.getAttribute("data-dn-padding")).toBe("lg");
      if (item !== current)
        expect(item.hasAttribute("aria-current")).toBe(false);
    }
  }
});

test("the breadcrumb and cycle badge use quieter presentation", () => {
  render(<KanbanBoardExample />);
  expect(
    screen
      .getByRole("navigation", { name: "Breadcrumb" })
      .querySelector("ol")
      ?.getAttribute("data-dn-emphasis"),
  ).toBe("secondary");
  const cycle = screen.getByText("Cycle 18 · Nov 2–13");
  expect(cycle.getAttribute("data-dn-emphasis")).toBe("tertiary");
  expect(cycle.getAttribute("data-dn-appearance")).toBe("outline");
});

test("the board and independent card scroll areas expose matching surface fades", () => {
  const { container } = render(<KanbanBoardExample />);
  const areas = container.querySelectorAll(".kanban-scroll-area");
  expect(areas).toHaveLength(5);
  for (const area of areas) {
    const fades = area.querySelectorAll(
      ":scope > .dn-base-ui-scroll-area-fade",
    );
    expect(fades).toHaveLength(2);
    for (const fade of fades)
      expect(
        (fade as HTMLElement).style.getPropertyValue("--dn-fade-color"),
      ).toBe("var(--dn-color-depth--1)");
  }
  expect(
    container.querySelectorAll(
      ".kanban-column .dn-base-ui-scroll-area-vertical",
    ),
  ).toHaveLength(4);
});
