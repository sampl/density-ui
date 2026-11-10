// @vitest-environment jsdom
// cspell:ignore ProtoLang
import "../../src/react/test/setup";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import ExampleBrowser from "./ExampleBrowser";
import DesignEditorExample from "./apps/DesignEditorExample";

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

beforeEach(() => {
  window.history.replaceState(null, "", "/");
});

test.each([
  ["employee-directory", "Employee directory"],
  ["company-wiki", "Company wiki"],
  ["agriculture-planting", "Planting console"],
  ["mars-rover", "Mars rover"],
  ["protolang", "Language learning"],
  ["unknown-example", "Code editor (IDE)"],
  ["", "Code editor (IDE)"],
])("opening example=%s selects %s", (id, title) => {
  window.history.replaceState(null, "", `/?example=${id}`);
  render(<ExampleBrowser />);

  expect(screen.getByRole("region", { name: title })).toBeTruthy();
  expect(screen.getByRole("combobox", { name: "Example" }).textContent).toBe(
    title,
  );
});

test("sidebar and picker preserve the URL and selection across reloads and history", async () => {
  const user = userEvent.setup();
  window.history.replaceState({ preview: true }, "", "/?review=active#preview");
  const { unmount } = render(<ExampleBrowser />);
  const sidebar = screen.getByRole("complementary", { name: "Examples" });

  await user.click(
    within(sidebar).getByRole("button", { name: "Company wiki" }),
  );
  expect(window.location.search).toBe("?review=active&example=company-wiki");
  expect(window.location.hash).toBe("#preview");
  expect(window.history.state).toEqual({ preview: true });

  await user.click(screen.getByRole("combobox", { name: "Example" }));
  await user.click(await screen.findByRole("option", { name: "Mars rover" }));
  expect(window.location.search).toBe("?review=active&example=mars-rover");

  unmount();
  render(<ExampleBrowser />);
  expect(screen.getByRole("region", { name: "Mars rover" })).toBeTruthy();

  window.history.back();
  await waitFor(() => {
    expect(screen.getByRole("region", { name: "Company wiki" })).toBeTruthy();
  });
  window.history.back();
  await waitFor(() => {
    expect(
      screen.getByRole("region", { name: "Code editor (IDE)" }),
    ).toBeTruthy();
  });
  window.history.forward();
  await waitFor(() => {
    expect(screen.getByRole("region", { name: "Company wiki" })).toBeTruthy();
  });
  window.history.forward();
  await waitFor(() => {
    expect(screen.getByRole("region", { name: "Mars rover" })).toBeTruthy();
  });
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
    "Employee directory",
    "Company wiki",
    "Trading terminal",
    "AI chat",
    "Metrics dashboard",
    "Home automation",
    "Content dashboard (CMS)",
    "Database administration",
    "Design editor",
    "Web browser",
  ]);
  expect(
    within(secretGroup)
      .getAllByRole("option")
      .map((option) => option.textContent),
  ).toEqual([
    "Audio workstation (DAW)",
    "Video editor",
    "Settings page",
    "Onboarding wizard",
    "SaaS login",
    "Kanban board",
    "Map explorer",
    "Planting console",
    "Mars rover",
    "Transit operations",
    "Election night",
    "Language learning",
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
  expect(within(controls).getByText("Theme").hidden).toBe(true);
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

test("design editor opens with at least fifteen layers and hidden chevrons", () => {
  render(<DesignEditorExample />);
  const tree = screen.getByRole("treegrid", { name: "Design layers" });
  expect(within(tree).getAllByRole("row").length).toBeGreaterThanOrEqual(15);
  for (const row of within(tree).getAllByRole("row")) {
    expect(
      row
        .querySelector(".dn-base-ui-tree-row")
        ?.getAttribute("data-dn-row-padding"),
    ).toBe("lg");
    expect(
      row
        .querySelector(".dn-base-ui-tree-row")
        ?.getAttribute("data-dn-emphasis"),
    ).toBe("primary");
  }
  expect(
    within(tree).getAllByRole("button", { name: /^Collapse / }),
  ).toHaveLength(6);
  expect(tree.querySelector(".dn-base-ui-tree-chevron-icon")).toBeNull();
});

test("design editor shows trailing lock actions on sample layers", () => {
  render(<DesignEditorExample />);
  const tree = screen.getByRole("treegrid", { name: "Design layers" });
  for (const name of ["Landscape", "Alpine lake", "Sky gradient"]) {
    const row = within(tree).getByRole("row", { name });
    const lock = within(row).getByRole("button", { name: `Lock ${name}` });
    expect(lock.closest(".dn-base-ui-tree-end")).toBeTruthy();
    expect(lock.getAttribute("data-dn-emphasis")).toBe("tertiary");
    expect(lock.querySelector("svg")).toBeTruthy();
  }

  const desktop = within(tree).getByRole("row", { name: "Desktop" });
  expect(within(desktop).queryByRole("button", { name: /^Lock / })).toBeNull();
});

test("light-only themes normalize the local preview without recoloring the body", async () => {
  const user = userEvent.setup();
  render(<ExampleBrowser />);
  const preview = screen.getByRole("region", { name: "Code editor (IDE)" });
  const theme = screen.getByRole("combobox", { name: "Theme" });
  const darkMode = screen.getByRole("checkbox", { name: "Dark mode" });
  await user.click(theme);
  await user.click(await screen.findByRole("option", { name: "Redmond 95" }));
  expect(preview.dataset.dnTheme).toBe("density-redmond-95");
  expect(preview.dataset.dnColorMode).toBe("light");
  expect(darkMode.getAttribute("aria-checked")).toBe("false");
  expect(darkMode.getAttribute("aria-disabled")).toBe("true");
  expect(screen.getByText("Redmond 95 supports light mode only.")).toBeTruthy();
  expect(document.body.hasAttribute("data-dn-theme")).toBe(false);
  await user.click(darkMode);
  expect(preview.dataset.dnColorMode).toBe("light");
  await user.click(theme);
  await user.click(
    await screen.findByRole("option", { name: "Density Modern" }),
  );
  expect(darkMode.getAttribute("aria-disabled")).not.toBe("true");
  expect(preview.dataset.dnColorMode).toBe("light");
  await user.click(darkMode);
  expect(preview.dataset.dnColorMode).toBe("dark");
});
