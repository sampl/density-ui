// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import DocsSearchPalette from "./DocsSearchPalette";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test("the search trigger is an icon button that opens the documentation palette", () => {
  vi.spyOn(window.navigator, "platform", "get").mockReturnValue("MacIntel");
  render(<DocsSearchPalette items={[]} />);

  const trigger = screen.getByRole("button", { name: "Search documentation" });
  expect(trigger.getAttribute("title")).toBe("Search (⌘K)");
  expect(screen.queryByRole("textbox")).toBeNull();

  fireEvent.click(trigger);
  const palette = screen.getByRole("dialog", { name: "Search documentation" });
  expect(
    within(palette).getByRole("textbox", { name: "Search documentation" }),
  ).toBeTruthy();
});

test("the search trigger advertises the Control shortcut on other platforms", () => {
  vi.spyOn(window.navigator, "platform", "get").mockReturnValue("Win32");
  render(<DocsSearchPalette items={[]} />);

  const trigger = screen.getByRole("button", { name: "Search documentation" });
  expect(trigger.getAttribute("title")).toBe("Search (Ctrl+K)");

  fireEvent.keyDown(window, { key: "k", ctrlKey: true });
  expect(
    screen.getByRole("dialog", { name: "Search documentation" }),
  ).toBeTruthy();
});
