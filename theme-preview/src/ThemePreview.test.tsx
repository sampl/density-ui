import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  densityDerivedPaletteVariableNames,
  densityThemeVariables,
} from "density-ui/theme";
import { ThemePreview } from "./ThemePreview";

const colors = densityThemeVariables.filter(
  (variable) => variable.valueType === "color",
);

describe("Theme preview", () => {
  it("names the theme picker without an extra visible label and switches appearance with pointer and keyboard", async () => {
    const user = userEvent.setup();
    render(<ThemePreview />);
    const header = within(screen.getByRole("banner"));
    expect(header.getByRole("combobox", { name: "Theme" })).toBeTruthy();
    expect(header.queryByText("Theme", { selector: "label" })).toBeNull();
    const darkMode = header.getByRole("switch", { name: "Dark mode" });
    expect(darkMode.getAttribute("aria-checked")).toBe("true");

    await user.click(darkMode);
    expect(darkMode.getAttribute("aria-checked")).toBe("false");
    expect(
      screen.getByLabelText("Theme preview").getAttribute("data-dn-color-mode"),
    ).toBe("light");

    darkMode.focus();
    await user.keyboard(" ");
    expect(darkMode.getAttribute("aria-checked")).toBe("true");
    expect(
      screen.getByLabelText("Theme preview").getAttribute("data-dn-color-mode"),
    ).toBe("dark");
  });

  it("keeps a light-only theme and its portal scope in light mode", async () => {
    const user = userEvent.setup();
    render(<ThemePreview />);
    const darkMode = screen.getByRole("switch", { name: "Dark mode" });
    await user.click(screen.getByRole("combobox", { name: "Theme" }));
    await user.click(await screen.findByRole("option", { name: "Redmond 95" }));
    expect(screen.getByLabelText("Theme preview").dataset.dnColorMode).toBe(
      "light",
    );
    expect(document.body.dataset.dnTheme).toBe("density-redmond-95");
    expect(document.body.dataset.dnColorMode).toBe("light");
    expect(darkMode.getAttribute("aria-checked")).toBe("false");
    expect(darkMode.getAttribute("aria-disabled")).toBe("true");
    expect(
      screen.getByText("Redmond 95 supports light mode only."),
    ).toBeTruthy();
    await user.click(darkMode);
    expect(document.body.dataset.dnColorMode).toBe("light");
    await user.click(screen.getByRole("combobox", { name: "Theme" }));
    await user.click(await screen.findByRole("option", { name: "Nord" }));
    expect(darkMode.getAttribute("aria-disabled")).not.toBe("true");
    expect(darkMode.getAttribute("aria-checked")).toBe("false");
    await user.click(darkMode);
    expect(document.body.dataset.dnColorMode).toBe("dark");
  });

  it("lists every public theme color with its own live swatch in expandable groups", async () => {
    const user = userEvent.setup();
    render(<ThemePreview />);
    const inventory = screen.getByRole("complementary", {
      name: "Theme colors",
    });
    const rows = within(inventory).getAllByRole("listitem");
    for (const name of ["Charts", "Clickable", "Typable"]) {
      await user.click(within(inventory).getByRole("button", { name }));
      rows.push(...within(inventory).getAllByRole("listitem"));
    }

    const names = [
      ...colors.map((color) => color.name),
      ...densityDerivedPaletteVariableNames,
    ];
    expect(rows).toHaveLength(names.length);
    expect(
      rows.map((row) => row.getAttribute("data-color-token")).sort(),
    ).toEqual(names.sort());
    for (const name of names) {
      const row = rows.find(
        (candidate) => candidate.getAttribute("data-color-token") === name,
      )!;
      expect(within(row).getByText(name)).toBeTruthy();
      expect(
        row.querySelector<HTMLElement>(".theme-color-swatch-fill")?.style
          .backgroundColor,
      ).toBe(`var(${name})`);
    }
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
        .getByRole("button", { name: "General" })
        .getAttribute("aria-expanded"),
    ).toBe("true");
    expect(
      screen
        .getByRole("button", { name: "Charts" })
        .getAttribute("aria-expanded"),
    ).toBe("false");
  });

  it("opens at most one color group and lets the open group close", async () => {
    const user = userEvent.setup();
    render(<ThemePreview />);
    const general = screen.getByRole("button", { name: "General" });
    const charts = screen.getByRole("button", { name: "Charts" });
    await user.click(charts);
    expect(general.getAttribute("aria-expanded")).toBe("false");
    expect(charts.getAttribute("aria-expanded")).toBe("true");
    await user.click(charts);
    expect(charts.getAttribute("aria-expanded")).toBe("false");
    expect(general.getAttribute("aria-expanded")).toBe("false");
  });

  it("opens the first search group and restores the unfiltered section after searching", async () => {
    const user = userEvent.setup();
    render(<ThemePreview />);
    await user.click(screen.getByRole("button", { name: "Charts" }));
    const filter = screen.getByRole("textbox", { name: "Filter colors" });
    fireEvent.change(filter, { target: { value: "foreground" } });
    const general = screen.getByRole("button", { name: "General" });
    const clickable = screen.getByRole("button", { name: "Clickable" });
    expect(clickable.getAttribute("aria-expanded")).toBe("true");
    expect(general.getAttribute("aria-expanded")).toBe("false");
    expect(
      screen
        .getByRole("button", { name: "Typable" })
        .getAttribute("aria-expanded"),
    ).toBe("false");
    await user.click(general);
    expect(general.getAttribute("aria-expanded")).toBe("true");
    expect(clickable.getAttribute("aria-expanded")).toBe("false");
    await user.click(general);
    expect(general.getAttribute("aria-expanded")).toBe("false");
    fireEvent.change(filter, { target: { value: "" } });
    expect(
      screen
        .getByRole("button", { name: "General" })
        .getAttribute("aria-expanded"),
    ).toBe("false");
    expect(
      screen
        .getByRole("button", { name: "Charts" })
        .getAttribute("aria-expanded"),
    ).toBe("true");
  });

  it("switches the selected theme for both colors and the single specimen", async () => {
    const user = userEvent.setup();
    render(<ThemePreview />);
    await user.click(screen.getByRole("combobox", { name: "Theme" }));
    await user.click(await screen.findByRole("option", { name: "Nord" }));

    const root = screen.getByLabelText("Theme preview");
    expect(root.getAttribute("data-dn-theme")).toBe("density-nord");
    expect(
      root.contains(
        screen.getByRole("complementary", { name: "Theme colors" }),
      ),
    ).toBe(true);
    expect(within(root).getAllByRole("main")).toHaveLength(1);
    expect(document.body.dataset.dnTheme).toBe("density-nord");
  });

  it("refreshes displayed CSS values on theme and mode changes and restores portal scope", () => {
    const originalTheme = document.body.dataset.dnTheme;
    const originalMode = document.body.dataset.dnColorMode;
    document.body.dataset.dnTheme = "existing-theme";
    document.body.dataset.dnColorMode = "light";
    const nativeGetComputedStyle = window.getComputedStyle.bind(window);
    const computedStyle = vi
      .spyOn(window, "getComputedStyle")
      .mockImplementation((element, pseudo) => {
        if (element.getAttribute("aria-label") !== "Theme preview") {
          return nativeGetComputedStyle(element, pseudo);
        }
        return {
          getPropertyValue: () =>
            element.getAttribute("data-dn-color-mode") === "dark"
              ? "#101010"
              : "#fafafa",
        } as unknown as CSSStyleDeclaration;
      });

    try {
      const { unmount } = render(<ThemePreview />);
      const first = screen
        .getByRole("complementary", { name: "Theme colors" })
        .querySelector("li");
      expect(first?.textContent).toContain("#101010");
      fireEvent.click(screen.getByRole("switch", { name: "Dark mode" }));
      expect(
        screen
          .getByLabelText("Theme preview")
          .getAttribute("data-dn-color-mode"),
      ).toBe("light");
      expect(first?.textContent).toContain("#fafafa");
      expect(document.body.dataset.dnColorMode).toBe("light");
      unmount();
      expect(document.body.dataset.dnTheme).toBe("existing-theme");
      expect(document.body.dataset.dnColorMode).toBe("light");
    } finally {
      computedStyle.mockRestore();
      if (originalTheme === undefined) delete document.body.dataset.dnTheme;
      else document.body.dataset.dnTheme = originalTheme;
      if (originalMode === undefined) delete document.body.dataset.dnColorMode;
      else document.body.dataset.dnColorMode = originalMode;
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
    const rows = within(inventory).getAllByRole("listitem");
    expect(rows.map((row) => row.getAttribute("data-color-token"))).toEqual(
      [1, 2, 3, 4, 5].map((slot) => `--dn-color-chart-series-${slot}`),
    );
    expect(
      rows[0].querySelector<HTMLElement>(".theme-color-swatch-fill")?.style
        .backgroundColor,
    ).toBe("var(--dn-color-chart-series-1)");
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
    ).toEqual(["Depth -2", "Depth -1", "Depth 0", "Depth 1", "Depth 2"]);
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
