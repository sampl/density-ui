// @vitest-environment jsdom
// cspell:ignore ProtoLang
import "../../../src/react/test/setup";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { getDensityThemePickerThemes } from "density-ui/theme";
import ExampleBrowser from "./ExampleBrowser";
import { DesignEditorExample } from "density-examples";

vi.mock("density-examples", async (importOriginal) => {
  const examples = await importOriginal<typeof import("density-examples")>();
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

afterEach(() => {
  // cspell:ignore unstub
  vi.unstubAllGlobals();
});

test("online DAW starts in Dracula and offers only public themes", async () => {
  vi.stubGlobal(
    "location",
    new URL("https://densityui.com/?example=digital-audio-workstation"),
  );
  const user = userEvent.setup();
  render(<ExampleBrowser />);
  const theme = screen.getByRole("combobox", { name: "Theme" });
  expect(getPreviewAppearance("Audio workstation (DAW)").dataset.dnTheme).toBe(
    "density-dracula-dark",
  );
  expect(theme.textContent).toBe("Dracula");
  await user.click(theme);
  expect(screen.getByRole("option", { name: "Dracula" })).toBeTruthy();
  expect(screen.getByRole("option", { name: "Onyx" })).toBeTruthy();
  for (const name of [
    "[DRAFT] Studio light",
    "Nord light",
    "[DRAFT] Studio",
    "[DRAFT] Sculpted",
  ])
    expect(screen.queryByRole("option", { name })).toBeNull();
  expect(getPreviewAppearance("Audio workstation (DAW)").dataset.dnTheme).toBe(
    "density-dracula-dark",
  );
  await user.keyboard("{Escape}");
  expect(getPreviewAppearance("Audio workstation (DAW)").dataset.dnTheme).toBe(
    "density-dracula-dark",
  );
  await user.click(theme);
  await user.click(screen.getByRole("option", { name: "Density Modern" }));
  expect(getPreviewAppearance("Audio workstation (DAW)").dataset.dnTheme).toBe(
    "density-modern-dark",
  );
});

test("localhost example pickers offer draft themes", async () => {
  vi.stubGlobal("location", new URL("http://localhost:5174/"));
  const user = userEvent.setup();
  render(<ExampleBrowser />);
  await user.click(screen.getByRole("combobox", { name: "Theme" }));
  for (const name of [
    "[DRAFT] Studio light",
    "Nord light",
    "Onyx",
    "[DRAFT] Studio",
    "[DRAFT] Sculpted",
  ])
    expect(screen.getByRole("option", { name })).toBeTruthy();
});

test.each([
  ["employee-directory", "Employee directory"],
  ["company-wiki", "Company wiki"],
  ["agriculture-planting", "Planting console"],
  ["mars-rover", "Mars rover"],
  ["protolang", "Language learning"],
  ["browser-devtools", "Browser DevTools"],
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
  ["election-night", "Election night", "dark"],
  ["code-editor-ide", "Code editor (IDE)", "dark"],
  ["employee-directory", "Employee directory", "dark"],
  ["company-wiki", "Company wiki", "dark"],
  ["ai-chat-app", "AI chat", "dark"],
  ["content-dashboard-cms", "Content dashboard (CMS)", "dark"],
  ["database-administration", "Database administration", "dark"],
  ["kanban-board", "Kanban board", "dark"],
  ["design-editor", "Design editor", "dark"],
  ["browser-devtools", "Browser DevTools", "dark"],
])("opening example=%s loads its assigned appearance", (id, title, mode) => {
  window.history.replaceState(null, "", `/?example=${id}`);
  render(<ExampleBrowser />);

  expect(getPreviewAppearance(title).dataset).toMatchObject({
    dnTheme: `density-modern-${mode}`,
  });
  expect(screen.getByRole("combobox", { name: "Theme" }).textContent).toBe(
    "Density Modern",
  );
});

test.each([
  [
    "stock-trading-tool",
    "Trading terminal",
    "density-modern-dark",
    "Density Modern",
  ],
  [
    "digital-audio-workstation",
    "Audio workstation (DAW)",
    "density-dracula-dark",
    "Dracula",
  ],
])(
  "%s uses its default theme on initial load and return",
  async (id, title, defaultTheme, themeName) => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", `/?example=${id}`);
    const { unmount } = render(<ExampleBrowser />);
    const theme = () => getPreviewAppearance(title).dataset.dnTheme;

    expect(theme()).toBe(defaultTheme);
    expect(screen.getByRole("combobox", { name: "Theme" }).textContent).toBe(
      themeName,
    );
    await chooseOption(
      user,
      screen.getByRole("combobox", { name: "Theme" }),
      "[DRAFT] Studio light",
    );
    expect(theme()).toBe("density-studio-light");
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    expect(theme()).toBe("density-studio-light");

    await chooseOption(
      user,
      screen.getByRole("combobox", { name: "Example" }),
      "Company wiki",
    );
    await chooseOption(
      user,
      screen.getByRole("combobox", { name: "Example" }),
      title,
    );
    expect(theme()).toBe(defaultTheme);
    unmount();
    render(<ExampleBrowser />);
    expect(theme()).toBe(defaultTheme);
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
    dnTheme: "density-modern-dark",
  });
  await chooseOption(
    user,
    screen.getByRole("combobox", { name: "Theme" }),
    "Nord light",
  );

  await chooseOption(
    user,
    screen.getByRole("combobox", { name: "Example" }),
    "Mars rover",
  );
  expect(window.location.search).toBe("?review=active&example=mars-rover");
  expect(getPreviewAppearance("Mars rover").dataset).toMatchObject({
    dnTheme: "density-modern-dark",
  });
  await chooseOption(
    user,
    screen.getByRole("combobox", { name: "Theme" }),
    "Density Modern light",
  );

  unmount();
  render(<ExampleBrowser />);
  expect(getPreviewAppearance("Mars rover").dataset).toMatchObject({
    dnTheme: "density-modern-dark",
  });
  await chooseOption(
    user,
    screen.getByRole("combobox", { name: "Theme" }),
    "Density Modern light",
  );

  window.history.back();
  await waitFor(() => {
    expect(getPreviewAppearance("Company wiki").dataset).toMatchObject({
      dnTheme: "density-modern-dark",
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
      dnTheme: "density-modern-dark",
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

  const sidebar = screen.getByRole("complementary", { name: "Examples" });
  await user.click(
    within(sidebar).getByRole("button", { name: "Code editor (IDE)" }),
  );
  expect(window.location.search).toBe("?example=code-editor-ide");
  expect(getPreviewAppearance("Code editor (IDE)").dataset).toMatchObject({
    dnTheme: "density-acid-dark",
  });
  act(() => window.dispatchEvent(new PopStateEvent("popstate")));

  expect(getPreviewAppearance("Code editor (IDE)").dataset).toMatchObject({
    dnTheme: "density-acid-dark",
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
    "Audio workstation (DAW)",
    "Company wiki",
    "Video editor",
    "Trading terminal",
    "AI chat",
    "Metrics dashboard",
    "Database administration",
    "Kanban board",
    "Planting console",
    "Mars rover",
    "Transit operations",
    "Design editor",
    "Web browser",
    "Browser DevTools",
    "Document editor",
    "File browser",
  ]);
  expect(
    within(secretGroup)
      .getAllByRole("option")
      .map((option) => option.textContent),
  ).toEqual([
    "Employee directory",
    "Home automation",
    "Content dashboard (CMS)",
    "Settings page",
    "Onboarding wizard",
    "SaaS login",
    "Map explorer",
    "Precipitation dashboard",
    "Election night",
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
    within(publicGroup).getByRole("option", { name: "Video editor" }),
  );
  expect(picker.textContent).toBe("Video editor");
  expect(
    screen.getByRole("region", { name: "Video editor" }).textContent,
  ).toContain("Video editor preview");
  expect(
    within(publicNavigation)
      .getByRole("button", { name: "Video editor" })
      .getAttribute("aria-current"),
  ).toBe("page");
  await user.click(
    within(publicNavigation).getByRole("button", { name: "AI chat" }),
  );
  expect(
    within(publicNavigation)
      .getByRole("button", { name: "Video editor" })
      .hasAttribute("aria-current"),
  ).toBe(false);
  expect(picker.textContent).toBe("AI chat");
  expect(getPreviewAppearance("AI chat").getAttribute("data-dn-theme")).toBe(
    "density-modern-dark",
  );
});

test("grouped palette controls scope the preview and keep debug independent", async () => {
  const user = userEvent.setup();
  const { unmount } = render(<ExampleBrowser />);
  const preview = getPreviewAppearance("Code editor (IDE)");
  const theme = screen.getByRole("combobox", { name: "Theme" });
  expect(preview.dataset.dnTheme).toBe("density-modern-dark");
  expect(screen.queryByRole("combobox", { name: "Color mode" })).toBeNull();
  await user.click(theme);
  const light = await screen.findByRole("group", { name: "Light" });
  const dark = screen.getByRole("group", { name: "Dark" });
  expect(
    dark.compareDocumentPosition(light) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(within(light).getAllByRole("option")).toHaveLength(
    getDensityThemePickerThemes(location.hostname).filter(
      ({ colorMode }) => colorMode === "light",
    ).length,
  );
  expect(within(dark).getAllByRole("option")).toHaveLength(
    getDensityThemePickerThemes(location.hostname).filter(
      ({ colorMode }) => colorMode === "dark",
    ).length,
  );
  await user.click(
    within(light).getByRole("option", { name: "Density Modern light" }),
  );
  expect(preview.dataset.dnTheme).toBe("density-modern-light");
  expect(document.body.dataset.dnTheme).toBe("density-modern-light");
  const debug = screen.getByRole("checkbox", { name: "Debug" });
  await user.click(debug);
  expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(true);
  unmount();
  expect(document.body.hasAttribute("data-dn-theme")).toBe(false);
  expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(false);
});

test("the shell follows the OS without changing the selected palette", async () => {
  const systemPreference = Object.assign(new EventTarget(), { matches: false });
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue(systemPreference));
  try {
    const { unmount } = render(<ExampleBrowser />);
    const preview = getPreviewAppearance("Code editor (IDE)");
    const removeChangeListener = vi.spyOn(
      systemPreference,
      "removeEventListener",
    );
    expect(document.body.dataset.dnTheme).toBe("density-modern-light");
    expect(preview.dataset.dnTheme).toBe("density-modern-dark");
    act(() => {
      systemPreference.matches = true;
      systemPreference.dispatchEvent(new Event("change"));
    });
    expect(document.body.dataset.dnTheme).toBe("density-modern-dark");
    expect(preview.dataset.dnTheme).toBe("density-modern-dark");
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
      row.closest(".dn-base-ui-tree")?.getAttribute("data-dn-padding"),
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

test("Redmond is one selectable palette without recoloring the body", async () => {
  const user = userEvent.setup();
  render(<ExampleBrowser />);
  const preview = getPreviewAppearance("Code editor (IDE)");
  const theme = screen.getByRole("combobox", { name: "Theme" });
  await chooseOption(user, theme, "Redmond 95");
  expect(preview.dataset.dnTheme).toBe("density-redmond-95");
  expect(document.body.dataset.dnTheme).toBe("density-modern-light");
  await chooseOption(user, theme, "Density Modern");
  expect(preview.dataset.dnTheme).toBe("density-modern-dark");
});
