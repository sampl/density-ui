// @vitest-environment jsdom
// cspell:ignore ProtoLang
import "../../src/react/test/setup";
import { act, render, screen, waitFor, within } from "@testing-library/react";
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

async function chooseOption(
  user: ReturnType<typeof userEvent.setup>,
  trigger: HTMLElement,
  name: string,
) {
  await user.click(trigger);
  await user.click(await screen.findByRole("option", { name }));
}

function getPreviewAppearance(title: string) {
  return screen
    .getByText(`${title} preview`, { exact: true })
    .closest<HTMLElement>("[data-dn-theme]")!;
}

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
  const picker = screen.getByRole<HTMLButtonElement>("combobox", {
    name: "Example",
  });
  expect(picker.textContent).toBe(title);
});

test.each([
  ["election-night", "Election night", "Light", "light"],
  ["stock-trading-tool", "Trading terminal", "Dark", "dark"],
  ["code-editor-ide", "Code editor (IDE)", "Dark", "dark"],
  ["employee-directory", "Employee directory", "Light", "light"],
  ["company-wiki", "Company wiki", "Light", "light"],
  ["ai-chat-app", "AI chat", "Light", "light"],
  ["content-dashboard-cms", "Content dashboard (CMS)", "Light", "light"],
  ["database-administration", "Database administration", "Dark", "dark"],
  ["kanban-board", "Kanban board", "Dark", "dark"],
  ["design-editor", "Design editor", "Dark", "dark"],
])(
  "opening example=%s loads its assigned appearance",
  (id, title, label, mode) => {
    window.history.replaceState(null, "", `/?example=${id}`);
    render(<ExampleBrowser />);

    expect(getPreviewAppearance(title).dataset).toMatchObject({
      dnTheme: "density-modern",
      dnColorMode: mode,
    });
    expect(screen.getByRole("combobox", { name: "Theme" }).textContent).toBe(
      "Density Modern",
    );
    expect(
      screen.getByRole("combobox", { name: "Color mode" }).textContent,
    ).toBe(label);
  },
);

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
  expect(getPreviewAppearance("Company wiki").dataset).toMatchObject({
    dnTheme: "density-modern",
    dnColorMode: "light",
  });
  await chooseOption(
    user,
    screen.getByRole("combobox", { name: "Theme" }),
    "Nord",
  );

  await chooseOption(
    user,
    screen.getByRole("combobox", { name: "Example" }),
    "Mars rover",
  );
  expect(window.location.search).toBe("?review=active&example=mars-rover");
  expect(getPreviewAppearance("Mars rover").dataset).toMatchObject({
    dnTheme: "density-acid",
    dnColorMode: "dark",
  });
  await chooseOption(
    user,
    screen.getByRole("combobox", { name: "Color mode" }),
    "Light",
  );

  unmount();
  render(<ExampleBrowser />);
  expect(getPreviewAppearance("Mars rover").dataset).toMatchObject({
    dnTheme: "density-acid",
    dnColorMode: "dark",
  });
  await chooseOption(
    user,
    screen.getByRole("combobox", { name: "Theme" }),
    "Density Modern",
  );

  window.history.back();
  await waitFor(() => {
    expect(getPreviewAppearance("Company wiki").dataset).toMatchObject({
      dnTheme: "density-modern",
      dnColorMode: "light",
    });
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
    expect(getPreviewAppearance("Mars rover").dataset).toMatchObject({
      dnTheme: "density-acid",
      dnColorMode: "dark",
    });
  });
});

test("keeping the same example preserves its appearance overrides", async () => {
  const user = userEvent.setup();
  render(<ExampleBrowser />);
  await chooseOption(
    user,
    screen.getByRole("combobox", { name: "Theme" }),
    "Acid",
  );
  await chooseOption(
    user,
    screen.getByRole("combobox", { name: "Color mode" }),
    "Light",
  );

  const sidebar = screen.getByRole("complementary", { name: "Examples" });
  await user.click(
    within(sidebar).getByRole("button", { name: "Code editor (IDE)" }),
  );
  expect(window.location.search).toBe("?example=code-editor-ide");
  expect(getPreviewAppearance("Code editor (IDE)").dataset).toMatchObject({
    dnTheme: "density-acid",
    dnColorMode: "light",
  });
  act(() => window.dispatchEvent(new PopStateEvent("popstate")));

  expect(getPreviewAppearance("Code editor (IDE)").dataset).toMatchObject({
    dnTheme: "density-acid",
    dnColorMode: "light",
  });
});

test("picker groups public and secret examples and shares selection with navigation", async () => {
  const user = userEvent.setup();
  render(<ExampleBrowser />);

  const picker = screen.getByRole<HTMLButtonElement>("combobox", {
    name: "Example",
  });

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
    "Kanban board",
    "Planting console",
    "Mars rover",
    "Transit operations",
    "Design editor",
    "Web browser",
    "Election night",
    "Document editor",
    "File browser",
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
    "Map explorer",
    "Language learning",
  ]);

  const sidebar = screen.getByRole("complementary", {
    name: "Examples",
    hidden: true,
  });
  const publicNavigation = within(sidebar).getByRole("navigation", {
    name: "Public",
    hidden: true,
  });
  const secretNavigation = within(sidebar).getByRole("navigation", {
    name: "Secret",
    hidden: true,
  });
  for (const [navigation, group] of [
    [publicNavigation, publicGroup],
    [secretNavigation, secretGroup],
  ]) {
    expect(
      within(navigation)
        .getAllByRole("button", { hidden: true })
        .map((button) => button.textContent),
    ).toEqual(
      within(group)
        .getAllByRole("option", { hidden: true })
        .map((option) => option.textContent),
    );
  }
  await user.click(
    within(secretGroup).getByRole("option", { name: "Video editor" }),
  );
  expect(picker.textContent).toBe("Video editor");
  expect(
    screen.getByRole("region", { name: "Video editor" }).textContent,
  ).toContain("Video editor preview");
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
  expect(picker.textContent).toBe("AI chat");
  expect(
    getPreviewAppearance("AI chat").getAttribute("data-dn-color-mode"),
  ).toBe("light");
});

test("preview controls apply the selected theme, color mode, and Density debug mode", async () => {
  const user = userEvent.setup();
  const { unmount } = render(<ExampleBrowser />);
  const preview = getPreviewAppearance("Code editor (IDE)");
  const controls = screen.getByRole("toolbar", { name: "Example controls" });
  const theme = within(controls).getByRole("combobox", { name: "Theme" });
  const colorMode = within(controls).getByRole("combobox", {
    name: "Color mode",
  });
  const debugMode = within(controls).getByRole("checkbox", {
    name: "Debug",
  });

  expect(preview.getAttribute("data-dn-theme")).toBe("density-modern");
  expect(preview.getAttribute("data-dn-color-mode")).toBe("dark");
  expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(false);

  await chooseOption(user, theme, "Acid");
  await chooseOption(user, colorMode, "Light");
  await user.click(debugMode);

  expect(preview.getAttribute("data-dn-theme")).toBe("density-acid");
  expect(preview.getAttribute("data-dn-color-mode")).toBe("light");
  expect(document.body.getAttribute("data-dn-theme")).toBe("density-modern");
  expect(document.body.getAttribute("data-dn-color-mode")).toBe("light");
  expect(
    screen
      .getByRole("separator", { name: "Resize preview width" })
      .closest("[data-dn-theme]"),
  ).toBe(document.body);
  expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(true);

  await user.click(debugMode);
  expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(false);

  await user.click(debugMode);
  unmount();
  expect(document.body.hasAttribute("data-dn-theme")).toBe(false);
  expect(document.body.hasAttribute("data-dn-color-mode")).toBe(false);
  expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(false);
});

test("the shell always follows the OS and the preview follows when System is selected", async () => {
  const user = userEvent.setup();
  const systemPreference = Object.assign(new EventTarget(), {
    matches: false,
  });
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue(systemPreference));
  try {
    const { unmount } = render(<ExampleBrowser />);
    const preview = getPreviewAppearance("Code editor (IDE)");
    const colorMode = screen.getByRole("combobox", { name: "Color mode" });
    const removeChangeListener = vi.spyOn(
      systemPreference,
      "removeEventListener",
    );

    expect(document.body.dataset.dnColorMode).toBe("light");
    expect(preview.dataset.dnColorMode).toBe("dark");
    act(() => {
      systemPreference.matches = true;
      systemPreference.dispatchEvent(new Event("change"));
    });
    expect(document.body.dataset.dnColorMode).toBe("dark");
    await chooseOption(user, colorMode, "Light");
    expect(preview.dataset.dnColorMode).toBe("light");
    expect(document.body.dataset.dnColorMode).toBe("dark");

    await chooseOption(user, colorMode, "System");
    expect(preview.dataset.dnColorMode).toBe("dark");
    act(() => {
      systemPreference.matches = false;
      systemPreference.dispatchEvent(new Event("change"));
    });
    expect(document.body.dataset.dnColorMode).toBe("light");
    expect(preview.dataset.dnColorMode).toBe("light");
    unmount();
    expect(removeChangeListener).toHaveBeenCalledWith(
      "change",
      expect.any(Function),
    );
  } finally {
    // cspell:ignore unstub
    vi.unstubAllGlobals();
  }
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
  const preview = getPreviewAppearance("Code editor (IDE)");
  const theme = screen.getByRole("combobox", { name: "Theme" });
  const colorMode = screen.getByRole<HTMLButtonElement>("combobox", {
    name: "Color mode",
  });
  await chooseOption(user, theme, "Redmond 95");
  expect(preview.dataset.dnTheme).toBe("density-redmond-95");
  expect(preview.dataset.dnColorMode).toBe("light");
  expect(colorMode.textContent).toBe("Light");
  expect(colorMode.disabled).toBe(true);
  expect(screen.getByText("Redmond 95 supports light mode only.")).toBeTruthy();
  expect(document.body.dataset.dnTheme).toBe("density-modern");
  await chooseOption(user, theme, "Density Modern");
  expect(colorMode.disabled).toBe(false);
  expect(colorMode.textContent).toBe("Light");
  expect(preview.dataset.dnColorMode).toBe("light");
  await chooseOption(user, colorMode, "Dark");
  expect(preview.dataset.dnColorMode).toBe("dark");
});
