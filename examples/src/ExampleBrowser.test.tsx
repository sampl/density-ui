// @vitest-environment jsdom
import "../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import ExampleBrowser from "./ExampleBrowser";

vi.mock("./examples", async (importOriginal) => {
  const examples = await importOriginal<typeof import("./examples")>();
  return {
    ...examples,
    allExamples: examples.allExamples.map((example) => ({
      ...example,
      component: () => <p>{example.title} preview</p>,
    })),
  };
});

test("picker groups public and secret examples and shares selection with navigation", async () => {
  const user = userEvent.setup();
  render(<ExampleBrowser />);

  const picker = screen.getByRole("combobox", { name: "Example" });
  await user.click(picker);

  const publicGroup = await screen.findByRole("group", { name: "Public" });
  const secretGroup = screen.getByRole("group", { name: "Secret" });
  expect(
    within(publicGroup)
      .getAllByRole("option")
      .map((option) => option.textContent),
  ).toEqual([
    "Code editor (IDE)",
    "Trading terminal",
    "AI chat",
    "Metrics dashboard",
  ]);
  expect(
    within(secretGroup)
      .getAllByRole("option")
      .map((option) => option.textContent),
  ).toEqual([
    "Audio workstation (DAW)",
    "Video editor",
    "Content dashboard (CMS)",
    "Database administration",
    "Settings page",
    "Onboarding wizard",
    "Kanban board",
  ]);

  await user.click(
    within(secretGroup).getByRole("option", { name: "Video editor" }),
  );
  expect(picker.textContent).toContain("Video editor");
  expect(picker.textContent).not.toContain("Secret");
  expect(
    screen.getByRole("region", { name: "Video editor" }).textContent,
  ).toContain("Video editor preview");

  const sidebar = screen.getByRole("complementary", { name: "Examples" });
  const publicNavigation = within(sidebar).getByRole("navigation", {
    name: "Public",
  });
  const secretNavigation = within(sidebar).getByRole("navigation", {
    name: "Secret",
  });
  for (const [navigation, group] of [
    [publicNavigation, publicGroup],
    [secretNavigation, secretGroup],
  ]) {
    expect(
      within(navigation)
        .getAllByRole("button")
        .map((button) => button.textContent),
    ).toEqual(
      within(group)
        .getAllByRole("option", { hidden: true })
        .map((option) => option.textContent),
    );
  }
  expect(
    within(secretNavigation)
      .getByRole("button", { name: "Video editor" })
      .getAttribute("aria-current"),
  ).toBe("page");
  await user.click(
    within(publicNavigation).getByRole("button", { name: "AI chat" }),
  );
  expect(
    within(secretNavigation)
      .getByRole("button", { name: "Video editor" })
      .hasAttribute("aria-current"),
  ).toBe(false);
  expect(picker.textContent).toContain("AI chat");
  expect(
    screen
      .getByRole("region", { name: "AI chat" })
      .getAttribute("data-dn-color-mode"),
  ).toBe("dark");
});

test("preview controls apply the selected theme, color mode, and Density debug mode", async () => {
  const user = userEvent.setup();
  const { unmount } = render(<ExampleBrowser />);
  const preview = screen.getByRole("region", { name: "Code editor (IDE)" });
  const controls = screen.getByRole("toolbar", { name: "Example controls" });
  const theme = within(controls).getByRole("combobox", { name: "Theme" });
  const darkMode = within(controls).getByRole("checkbox", {
    name: "Dark mode",
  });
  const debugMode = within(controls).getByRole("checkbox", {
    name: "Debug mode",
  });

  expect(preview.getAttribute("data-dn-theme")).toBe("density-modern");
  expect(preview.getAttribute("data-dn-color-mode")).toBe("dark");
  expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(false);

  await user.click(theme);
  await user.click(await screen.findByRole("option", { name: "Acid" }));
  await user.click(darkMode);
  await user.click(debugMode);

  expect(preview.getAttribute("data-dn-theme")).toBe("density-acid");
  expect(preview.getAttribute("data-dn-color-mode")).toBe("light");
  expect(document.body.hasAttribute("data-dn-theme")).toBe(false);
  expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(true);

  await user.click(debugMode);
  expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(false);

  await user.click(debugMode);
  unmount();
  expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(false);
});
