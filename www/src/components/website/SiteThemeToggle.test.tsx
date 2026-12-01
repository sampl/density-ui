// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import type { SiteThemePreference } from "@/utils/site-theme";
import SiteThemeToggle from "./SiteThemeToggle";

afterEach(() => {
  cleanup();
  delete window.densitySiteTheme;
});

test("the appearance toggle keeps exactly one preference selected", () => {
  let preference: SiteThemePreference = "system";
  const listeners = new Set<() => void>();
  const setPreference = vi.fn((next: SiteThemePreference) => {
    preference = next;
    listeners.forEach((listener) => listener());
  });
  window.densitySiteTheme = {
    getPreference: () => preference,
    setPreference: (next) => setPreference(next as SiteThemePreference),
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    applyToShell: () => {},
  };

  render(<SiteThemeToggle />);

  const group = within(screen.getByRole("group", { name: "Site appearance" }));
  for (const name of ["System", "Dark", "Light"]) {
    const button = group.getByRole("button", { name });
    expect(button.textContent).toBe("");
    expect(button.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
  }
  const system = group.getByRole("button", { name: "System" });
  expect(group.getAllByRole("button", { pressed: true })).toEqual([system]);

  const dark = group.getByRole("button", { name: "Dark" });
  fireEvent.click(dark);
  fireEvent.click(dark);
  expect(group.getAllByRole("button", { pressed: true })).toEqual([dark]);
  expect(setPreference).toHaveBeenCalledTimes(1);
  expect(setPreference).toHaveBeenCalledWith("dark");

  const light = group.getByRole("button", { name: "Light" });
  fireEvent.click(light);
  expect(group.getAllByRole("button", { pressed: true })).toEqual([light]);

  fireEvent.click(system);
  expect(group.getAllByRole("button", { pressed: true })).toEqual([system]);
});

test("the appearance toggle is a website-only control and defaults to Dark", () => {
  render(<SiteThemeToggle />);
  const group = within(screen.getByRole("group", { name: "Site appearance" }));
  expect(group.getAllByRole("button", { pressed: true })).toEqual([
    group.getByRole("button", { name: "Dark" }),
  ]);
});
