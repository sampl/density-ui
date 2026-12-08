import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  densityDerivedPaletteVariableNames,
  densityThemeVariables,
  densityThemes,
} from "density-ui/theme";
import { ThemeColorTree } from "./ThemeColorTree";
import { ThemePreview } from "./ThemePreview";

const colors = densityThemeVariables.filter(
  (variable) => variable.valueType === "color",
);

async function chooseOption(
  user: ReturnType<typeof userEvent.setup>,
  trigger: HTMLElement,
  name: string,
) {
  await user.click(trigger);
  await user.click(await screen.findByRole("option", { name }));
}

function specimen() {
  return screen
    .getByRole("main", { name: "Rendered theme preview" })
    .querySelector<HTMLElement>(".theme-specimen")!;
}

describe("Theme preview", () => {
  it("resizes the color sidebar by keyboard and pointer within its bounds", () => {
    render(<ThemePreview />);
    const sidebar = screen.getByRole("complementary", { name: "Theme colors" });
    const rail = screen.getByRole("separator", {
      name: "Resize color sidebar",
    });
    const workspace = sidebar.parentElement!;
    const capturePointer = vi.fn();
    Object.defineProperty(rail, "setPointerCapture", { value: capturePointer });
    function dispatchPointer(type: string, clientX: number) {
      const event = new MouseEvent(type, { bubbles: true, clientX });
      Object.defineProperty(event, "pointerId", { value: 1 });
      fireEvent(rail, event);
    }
    vi.spyOn(workspace, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 0, 900, 600),
    );
    vi.spyOn(sidebar, "getBoundingClientRect").mockImplementation(() => {
      const width = Number(
        workspace.style.gridTemplateColumns.match(/min\((\d+)px/)?.[1],
      );
      return new DOMRect(0, 0, width || 320, 600);
    });

    expect(rail.getAttribute("aria-controls")).toBe(sidebar.id);
    fireEvent.keyDown(rail, { key: "ArrowRight" });
    expect(rail.getAttribute("aria-valuenow")).toBe("336");
    fireEvent.keyDown(rail, { key: "Home" });
    expect(rail.getAttribute("aria-valuenow")).toBe("160");

    dispatchPointer("pointerdown", 160);
    expect(capturePointer).toHaveBeenCalledWith(1);
    dispatchPointer("pointermove", 210);
    expect(rail.getAttribute("aria-valuenow")).toBe("210");
    dispatchPointer("pointermove", 800);
    expect(rail.getAttribute("aria-valuenow")).toBe("540");
    dispatchPointer("pointerup", 800);
    dispatchPointer("pointermove", 280);
    expect(workspace.style.gridTemplateColumns).toContain("540px");
  });

  it("puts the grouped palette selector and color filter in the named toolbar", async () => {
    const user = userEvent.setup();
    render(<ThemePreview />);
    const toolbar = within(
      screen.getByRole("toolbar", { name: "Theme preview controls" }),
    );
    const theme = toolbar.getByRole("combobox", { name: "Theme" });
    const filter = toolbar.getByRole("textbox", { name: "Filter colors" });
    expect(
      toolbar.getByRole("heading", { name: "Theme preview" }),
    ).toBeTruthy();
    expect(toolbar.queryByRole("combobox", { name: "Color mode" })).toBeNull();
    expect(theme.textContent).toBe("Density Modern light");
    await user.tab();
    expect(document.activeElement).toBe(filter);
    await user.tab();
    expect(document.activeElement).toBe(theme);
    await user.click(theme);
    const light = await screen.findByRole("group", { name: "Light" });
    const dark = screen.getByRole("group", { name: "Dark" });
    expect(
      dark.compareDocumentPosition(light) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(within(light).getAllByRole("option")).toHaveLength(
      densityThemes.filter(({ colorMode }) => colorMode === "light").length,
    );
    expect(within(dark).getAllByRole("option")).toHaveLength(
      densityThemes.filter(({ colorMode }) => colorMode === "dark").length,
    );
    await user.click(
      within(dark).getByRole("option", { name: "Density Modern" }),
    );
    expect(specimen().dataset.dnTheme).toBe("density-modern-dark");
  });

  it("toggles Debug on the specimen window without changing the preview shell", async () => {
    const user = userEvent.setup();
    render(<ThemePreview />);
    const debug = within(
      screen.getByRole("toolbar", { name: "Theme preview controls" }),
    ).getByRole("checkbox", { name: "Debug" });
    const shell = screen.getByLabelText("Theme preview");

    expect(debug.getAttribute("aria-checked")).toBe("false");
    expect(specimen().hasAttribute("data-dn-debug-mode")).toBe(false);
    await user.click(debug);
    expect(debug.getAttribute("aria-checked")).toBe("true");
    expect(specimen().hasAttribute("data-dn-debug-mode")).toBe(true);
    expect(shell.closest("[data-dn-debug-mode]")).toBeNull();
    await user.click(debug);
    expect(debug.getAttribute("aria-checked")).toBe("false");
    expect(specimen().hasAttribute("data-dn-debug-mode")).toBe(false);
  });

  it.each([
    ["[DRAFT] Studio light", "density-studio-light"],
    ["[DRAFT] Studio", "density-studio-dark"],
    ["[DRAFT] Sculpted", "density-sculpted-dark"],
    ["Onyx", "density-onyx-dark"],
  ])("selects %s for the surface specimen", async (name, id) => {
    const user = userEvent.setup();
    render(<ThemePreview />);
    await chooseOption(
      user,
      screen.getByRole("combobox", { name: "Theme" }),
      name,
    );
    expect(specimen().dataset.dnTheme).toBe(id);
    expect(
      screen
        .getByRole("region", { name: "Surface effects" })
        .closest(".theme-specimen"),
    ).toBe(specimen());
  });

  it("follows live OS changes in the shell and retains the specimen palette", async () => {
    const user = userEvent.setup();
    const mediaQuery = Object.assign(new EventTarget(), { matches: false });
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => mediaQuery),
    );
    try {
      const { unmount } = render(<ThemePreview />);
      const shell = screen.getByLabelText("Theme preview");
      const removeListener = vi.spyOn(mediaQuery, "removeEventListener");
      expect(shell.dataset.dnTheme).toBe("density-modern-light");
      expect(specimen().dataset.dnTheme).toBe("density-modern-light");
      await chooseOption(
        user,
        screen.getByRole("combobox", { name: "Theme" }),
        "Nord",
      );
      act(() => {
        mediaQuery.matches = true;
        mediaQuery.dispatchEvent(new Event("change"));
      });
      expect(shell.dataset.dnTheme).toBe("density-modern-dark");
      expect(specimen().dataset.dnTheme).toBe("density-nord-dark");
      expect(document.body.dataset.dnTheme).toBe("density-modern-dark");
      unmount();
      expect(removeListener).toHaveBeenCalledWith(
        "change",
        expect.any(Function),
      );
    } finally {
      // cspell:ignore unstub
      vi.unstubAllGlobals();
    }
  });

  it("selects Redmond independently of the shell", async () => {
    const user = userEvent.setup();
    render(<ThemePreview />);
    const theme = screen.getByRole("combobox", { name: "Theme" });
    await chooseOption(user, theme, "Redmond 95");
    expect(specimen().dataset.dnTheme).toBe("density-redmond-95");
    expect(screen.getByLabelText("Theme preview").dataset.dnTheme).toBe(
      "density-modern-light",
    );
    expect(document.body.dataset.dnTheme).toBe("density-modern-light");
    await chooseOption(user, theme, "Nord");
    expect(specimen().dataset.dnTheme).toBe("density-nord-dark");
  });

  it("lists every public theme color with a swatch in the nested tree", () => {
    render(<ThemePreview />);
    const inventory = screen.getByRole("treegrid", {
      name: "Theme color inventory",
    });
    expect(
      within(inventory)
        .getAllByRole("row")
        .filter((row) => row.getAttribute("aria-level") === "1")
        .map((row) => row.getAttribute("aria-label")),
    ).toEqual(["General", "Color", "Clickable", "Typable"]);
    for (const name of [
      "Accent",
      "Border",
      "Surface",
      "Text",
      "Depth",
      "OS-specific",
    ]) {
      expect(
        within(inventory).getByRole("row", { name }).getAttribute("aria-level"),
      ).toBe("2");
    }

    fireEvent.change(screen.getByRole("textbox", { name: "Filter colors" }), {
      target: { value: "--dn-color-" },
    });
    const rows = [...inventory.querySelectorAll("[data-color-token]")];
    const names = [
      ...colors.map((color) => color.name),
      ...densityDerivedPaletteVariableNames,
    ];
    expect(rows).toHaveLength(names.length);
    expect(
      rows.map((row) => row.getAttribute("data-color-token")).sort(),
    ).toEqual(names.sort());
    for (const row of rows) {
      const name = row.getAttribute("data-color-token")!;
      expect(within(row as HTMLElement).getByText(name)).toBeTruthy();
      expect(row.querySelector(".theme-color-swatch-fill")).toBeTruthy();
    }
  });

  it("groups Clickable and Typable channels under interaction states", () => {
    render(<ThemePreview />);
    const inventory = within(
      screen.getByRole("treegrid", { name: "Theme color inventory" }),
    );
    const filter = screen.getByRole("textbox", { name: "Filter colors" });
    const stateNames = () =>
      inventory
        .getAllByRole("row")
        .filter((row) => row.getAttribute("aria-level") === "3")
        .map((row) => row.getAttribute("aria-label"));

    fireEvent.change(filter, { target: { value: "clickable-primary" } });
    expect(stateNames()).toEqual([
      "Normal",
      "Hover",
      "Active",
      "Focus",
      "Disabled",
      "Selected",
      "Selected active",
    ]);
    expect(
      inventory
        .getByRole("row", {
          name: "--dn-color-clickable-primary-selected-active-border",
        })
        .getAttribute("aria-level"),
    ).toBe("4");
    fireEvent.change(filter, { target: { value: "selected active" } });
    expect(new Set(stateNames())).toEqual(new Set(["Selected active"]));

    fireEvent.change(filter, { target: { value: "typable-secondary" } });
    expect(stateNames()).toEqual(["Normal", "Focus", "Disabled"]);
  });

  it("keeps the sidebar and specimen free of redundant introductions", () => {
    render(<ThemePreview />);
    expect(screen.queryByRole("heading", { name: "Colors" })).toBeNull();
    expect(screen.queryByRole("heading", { name: "Color" })).toBeNull();
    expect(
      screen.queryByText(`${colors.length} of ${colors.length}`),
    ).toBeNull();
    expect(screen.queryByText("Workspace overview")).toBeNull();
    expect(screen.queryByText(/Hover, press, and tab/)).toBeNull();
    expect(screen.queryByText("A place for your next idea")).toBeNull();
    expect(
      screen.queryByText("Everything your team needs to move forward."),
    ).toBeNull();
    expect(screen.queryByText(/Updated a moment ago/)).toBeNull();
    expect(
      screen.queryByRole("heading", { name: "Project settings" }),
    ).toBeNull();
    expect(screen.queryByRole("heading", { name: "Activity" })).toBeNull();
    expect(screen.queryByText("Team location")).toBeNull();
    expect(
      screen
        .getByRole("row", { name: "General" })
        .getAttribute("aria-expanded"),
    ).toBe("true");
    expect(
      screen.getByRole("row", { name: "Chart" }).getAttribute("aria-expanded"),
    ).toBe("false");
  });

  it("expands nested color branches independently and lets them close", async () => {
    const user = userEvent.setup();
    render(<ThemePreview />);
    const general = screen.getByRole("row", { name: "General" });
    const chart = screen.getByRole("row", { name: "Chart" });
    await user.click(
      within(chart).getByRole("button", { name: "Expand Chart" }),
    );
    expect(general.getAttribute("aria-expanded")).toBe("true");
    expect(chart.getAttribute("aria-expanded")).toBe("true");
    await user.click(
      within(chart).getByRole("button", { name: "Collapse Chart" }),
    );
    expect(chart.getAttribute("aria-expanded")).toBe("false");
    expect(general.getAttribute("aria-expanded")).toBe("true");
  });

  it("opens matching branches and restores browsing expansion after searching", async () => {
    const user = userEvent.setup();
    render(<ThemePreview />);
    const chart = screen.getByRole("row", { name: "Chart" });
    await user.click(
      within(chart).getByRole("button", { name: "Expand Chart" }),
    );
    const filter = screen.getByRole("textbox", { name: "Filter colors" });
    fireEvent.change(filter, { target: { value: "foreground" } });
    for (const name of ["Clickable", "Typable", "Named"]) {
      expect(
        screen.getByRole("row", { name }).getAttribute("aria-expanded"),
      ).toBe("true");
    }
    const clickable = screen.getByRole("row", { name: "Clickable" });
    await user.click(
      within(clickable).getByRole("button", { name: "Collapse Clickable" }),
    );
    expect(clickable.getAttribute("aria-expanded")).toBe("false");
    fireEvent.change(filter, { target: { value: "" } });
    expect(
      screen
        .getByRole("row", { name: "General" })
        .getAttribute("aria-expanded"),
    ).toBe("true");
    expect(
      screen.getByRole("row", { name: "Chart" }).getAttribute("aria-expanded"),
    ).toBe("true");
    expect(
      screen.getByRole("row", { name: "Named" }).getAttribute("aria-expanded"),
    ).toBe("false");
  });

  it("shows generated and default relationships and opens their source colors", async () => {
    const user = userEvent.setup();
    render(<ThemePreview />);
    const filter = screen.getByRole("textbox", { name: "Filter colors" });
    const inventory = screen.getByRole("treegrid", {
      name: "Theme color inventory",
    });
    fireEvent.change(filter, { target: { value: "destructive" } });
    expect(within(inventory).getByText("Defaults to")).toBeTruthy();
    const red = within(inventory).getByRole("link", { name: "red" });
    expect(red.getAttribute("href")).toBe("#--dn-color-red");
    red.focus();
    await user.keyboard("{Enter}");
    expect((filter as HTMLInputElement).value).toBe("--dn-color-red");
    expect(
      within(inventory).getByText("--dn-color-red", { exact: true }),
    ).toBeTruthy();

    await waitFor(() =>
      expect(document.activeElement).toBe(
        within(inventory).getByRole("row", { name: "--dn-color-red" }),
      ),
    );

    fireEvent.change(filter, { target: { value: "red-foreground" } });
    expect(within(inventory).getByText("Generated from")).toBeTruthy();
    expect(within(inventory).getByRole("link", { name: "red" })).toBeTruthy();
  });

  it("distinguishes equal overrides from defaults using declaration data", () => {
    const props = {
      query: "--dn-color-destructive",
      values: {
        "--dn-color-destructive": "#e00",
        "--dn-color-red": "#e00",
      },
      onQueryChange: vi.fn(),
    };
    const { rerender } = render(
      <ThemeColorTree
        {...props}
        omittedOverrides={["--dn-color-destructive"]}
      />,
    );
    expect(screen.getByText("Defaults to")).toBeTruthy();
    expect(screen.queryByText("#e00")).toBeNull();
    expect(screen.queryByText("override", { exact: true })).toBeNull();
    expect(screen.getByRole("link", { name: "red" })).toBeTruthy();
    rerender(<ThemeColorTree {...props} omittedOverrides={[]} />);
    const value = screen.getByText("#e00");
    expect(within(value).getByText("override", { exact: true })).toBeTruthy();
    expect(screen.queryByText("Defaults to")).toBeNull();
    expect(screen.queryByRole("link", { name: "red" })).toBeNull();
    rerender(<ThemeColorTree {...props} />);
    expect(
      screen.getByText("Override status unknown · defaults to"),
    ).toBeTruthy();
  });

  it("switches the selected theme for both colors and the single specimen", async () => {
    const user = userEvent.setup();
    render(<ThemePreview />);
    await chooseOption(
      user,
      screen.getByRole("combobox", { name: "Theme" }),
      "Nord light",
    );

    const root = screen.getByLabelText("Theme preview");
    expect(root.dataset.dnTheme).toBe("density-modern-light");
    expect(specimen().dataset.dnTheme).toBe("density-nord-light");
    expect(
      root.contains(
        screen.getByRole("complementary", { name: "Theme colors" }),
      ),
    ).toBe(true);
    expect(within(root).getAllByRole("main")).toHaveLength(1);
    expect(document.body.dataset.dnTheme).toBe("density-modern-light");
  });

  it("refreshes swatches and CSS values from the specimen and restores the shell portal scope", async () => {
    const user = userEvent.setup();
    const originalTheme = document.body.dataset.dnTheme;
    document.body.dataset.dnTheme = "existing-theme";
    const nativeGetComputedStyle = window.getComputedStyle.bind(window);
    const computedStyle = vi
      .spyOn(window, "getComputedStyle")
      .mockImplementation((element, pseudo) => {
        if (!element.classList.contains("theme-specimen")) {
          return nativeGetComputedStyle(element, pseudo);
        }
        return {
          getPropertyValue: () =>
            element.getAttribute("data-dn-theme") === "density-modern-light"
              ? "#101010"
              : "#fafafa",
        } as unknown as CSSStyleDeclaration;
      });

    try {
      const { unmount } = render(<ThemePreview />);
      await user.click(screen.getByRole("button", { name: "Expand Accent" }));
      const first = screen.getByRole("row", { name: "--dn-color-accent" });
      expect(first?.textContent).toContain("#101010");
      await chooseOption(
        user,
        screen.getByRole("combobox", { name: "Theme" }),
        "Density Modern",
      );
      expect(specimen().dataset.dnTheme).toBe("density-modern-dark");
      expect(first?.textContent).toContain("#fafafa");
      expect(
        first?.querySelector<HTMLElement>(".theme-color-swatch-fill")?.style
          .backgroundColor,
      ).toBe("rgb(250, 250, 250)");
      expect(document.body.dataset.dnTheme).toBe("density-modern-light");
      unmount();
      expect(document.body.dataset.dnTheme).toBe("existing-theme");
    } finally {
      computedStyle.mockRestore();
      if (originalTheme === undefined) delete document.body.dataset.dnTheme;
      else document.body.dataset.dnTheme = originalTheme;
    }
  });

  it("filters the inventory without changing the rendered specimen", () => {
    render(<ThemePreview />);
    const filter = screen.getByRole("textbox", { name: "Filter colors" });
    fireEvent.change(filter, {
      target: { value: "chart-series" },
    });
    const inventory = screen.getByRole("complementary", {
      name: "Theme colors",
    });
    const rows = [...inventory.querySelectorAll("[data-color-token]")];
    expect(rows.map((row) => row.getAttribute("data-color-token"))).toEqual(
      [1, 2, 3, 4, 5].map((slot) => `--dn-color-chart-series-${slot}`),
    );
    fireEvent.change(filter, { target: { value: "red-foreground" } });
    expect(
      within(inventory).getByText("--dn-color-red-foreground"),
    ).toBeTruthy();
    expect(
      screen.getByRole("main", { name: "Rendered theme preview" }),
    ).toBeTruthy();
  });

  it("keeps native component feedback without scripted product workflows", () => {
    render(<ThemePreview />);
    const specimen = within(
      screen.getByRole("main", { name: "Rendered theme preview" }),
    );
    expect(
      specimen.getAllByText(/^Depth -?\d+$/).map((label) => label.textContent),
    ).toEqual([
      "Depth -3",
      "Depth -2",
      "Depth -1",
      "Depth 0",
      "Depth 1",
      "Depth 2",
      "Depth 3",
    ]);
    expect(
      specimen.getByRole("textbox", { name: "Project name" }),
    ).toBeTruthy();
    expect(
      specimen
        .getByRole("button", { name: "Unavailable" })
        .hasAttribute("disabled"),
    ).toBe(true);
    expect(specimen.getAllByRole("status")).toHaveLength(3);
    expect(specimen.getByRole("img", { name: "Requests by day" })).toBeTruthy();
    expect(specimen.getByRole("img", { name: "Compass, 25°" })).toBeTruthy();
    const pin = specimen.getByRole("button", { name: "Pin project" });
    expect(pin.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(pin);
    expect(pin.getAttribute("aria-pressed")).toBe("true");
    const project = specimen.getByRole<HTMLInputElement>("textbox", {
      name: "Project name",
    });
    fireEvent.change(project, { target: { value: "Theme color sample" } });
    expect(project.value).toBe("Theme color sample");
    fireEvent.click(specimen.getByRole("button", { name: "New project" }));
    expect(project.value).toBe("Theme color sample");
    fireEvent.click(specimen.getByRole("button", { name: "Save changes" }));
    expect(specimen.queryByRole("button", { name: "Saved" })).toBeNull();
    expect(specimen.getByRole("button", { name: "Save changes" })).toBeTruthy();
    const updates = specimen.getByRole("checkbox", {
      name: "Weekly updates Get a summary when something changes.",
    });
    expect(updates.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(updates);
    expect(updates.getAttribute("aria-checked")).toBe("false");
    expect(specimen.queryByRole("button", { name: "Following" })).toBeNull();
    expect(specimen.queryByText("Northstar", { exact: true })).toBeNull();
  });

  it("uses horizontal public fields for project settings and retains their labels", () => {
    render(<ThemePreview />);
    for (const label of [
      "Project name",
      "Owner",
      "Contact email",
      "Workspace ID",
      "Archived project",
    ]) {
      const input = screen.getByRole("textbox", { name: label });
      expect(
        input
          .closest(".dn-base-ui-field")
          ?.getAttribute("data-dn-field-orientation"),
      ).toBe("horizontal");
    }
    expect(
      screen
        .getByRole("textbox", { name: "Contact email" })
        .getAttribute("aria-invalid"),
    ).toBe("true");
  });

  it("keeps project feedback together and places map widgets in the activity canvas", () => {
    render(<ThemePreview />);
    const details = within(
      screen.getByRole("region", { name: "Project details" }),
    );
    expect(details.getByRole("textbox", { name: "Project name" })).toBeTruthy();
    expect(details.getAllByRole("status")).toHaveLength(3);
    expect(details.getByText("New York · Last seen just now")).toBeTruthy();
    expect(details.getByText("Loading the next update")).toBeTruthy();
    expect(details.queryByRole("img", { name: "Compass, 25°" })).toBeNull();

    const activity = within(
      screen.getByRole("region", { name: "Activity and map" }),
    );
    const chart = activity.getByRole("img", { name: "Requests by day" });
    expect(chart.querySelector(".dn-base-ui-chart-line")).toBeTruthy();
    expect(chart.querySelectorAll('[data-dn-chart-mark="line"]')).toHaveLength(
      5,
    );
    expect(chart.querySelector('[data-dn-chart-mark="bar"]')).toBeNull();
    expect(within(chart).getByText("Mon")).toBeTruthy();
    expect(within(chart).getByText("Fri")).toBeTruthy();
    const canvas = within(
      activity.getByRole("region", { name: "Workspace map" }),
    );
    expect(canvas.getByRole("img", { name: "Compass, 25°" })).toBeTruthy();
    expect(canvas.getByRole("img", { name: "Current location" })).toBeTruthy();
    expect(activity.queryByText("Team location")).toBeNull();
  });

  it("uses decorative resize rails between specimen panes", () => {
    render(<ThemePreview />);
    const specimen = screen.getByRole("main", {
      name: "Rendered theme preview",
    });
    const rails = specimen.querySelectorAll(".dn-base-ui-resize-rail");
    expect(rails.length).toBeGreaterThan(0);
    expect(
      new Set(
        [...rails].map((rail) =>
          rail.getAttribute("data-dn-resize-rail-orientation"),
        ),
      ),
    ).toEqual(new Set(["horizontal", "vertical"]));
    for (const rail of rails) {
      expect(rail.getAttribute("aria-hidden")).toBe("true");
      expect(rail.hasAttribute("tabindex")).toBe(false);
    }
  });
});

describe("draft theme picker visibility", () => {
  it.each([
    ["localhost", true],
    ["127.0.0.1", true],
    ["[::1]", true],
    ["densityui.com", false],
  ] as const)("filters the picker at %s", async (hostname, local) => {
    const user = userEvent.setup();
    render(<ThemePreview hostname={hostname} />);
    const theme = screen.getByRole("combobox", { name: "Theme" });
    expect(theme.textContent).toBe("Density Modern light");
    await user.click(theme);
    await screen.findByRole("option", { name: "Density Modern light" });
    expect(screen.getByRole("option", { name: "Onyx" })).toBeTruthy();
    for (const name of [
      "Nord light",
      "[DRAFT] Studio light",
      "[DRAFT] Studio",
      "[DRAFT] Sculpted",
    ])
      expect(screen.queryByRole("option", { name }) !== null).toBe(local);
  });

  it("keeps an explicitly selected draft rendered and labeled when options become public-only", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<ThemePreview hostname="localhost" />);
    const picker = screen.getByRole("combobox", { name: "Theme" });
    await user.click(picker);
    await user.click(
      await screen.findByRole("option", { name: "[DRAFT] Sculpted" }),
    );
    rerender(<ThemePreview hostname="densityui.com" />);
    expect(screen.getByRole("combobox", { name: "Theme" }).textContent).toBe(
      "[DRAFT] Sculpted",
    );
    expect(specimen().dataset.dnTheme).toBe("density-sculpted-dark");
    await user.click(screen.getByRole("combobox", { name: "Theme" }));
    await screen.findByRole("option", { name: "Density Modern light" });
    expect(
      screen.queryByRole("option", { name: "[DRAFT] Sculpted" }),
    ).toBeNull();
    await user.click(
      screen.getByRole("option", { name: "Density Modern light" }),
    );
    expect(screen.getByRole("combobox", { name: "Theme" }).textContent).toBe(
      "Density Modern light",
    );
    expect(specimen().dataset.dnTheme).toBe("density-modern-light");
  });
});
