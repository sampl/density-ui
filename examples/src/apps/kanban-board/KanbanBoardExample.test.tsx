// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { render, screen } from "@testing-library/react";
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
