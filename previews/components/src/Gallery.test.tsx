import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { densityDepths } from "density-ui/core";
import { Skeleton, type HeatmapDatum } from "density-ui/react";
import { componentApiMetadata } from "density-ui/react/component-api";
import { densityThemes } from "density-ui/theme";
import { Gallery } from "./Gallery";
import { alphabetizedBuiltComponents, builtComponents } from "./componentIndex";
import { registeredComponentIds } from "./componentPreviewRegistry";
import {
  finitePreviewPropsByComponent,
  getComponentPreviewVariantRows,
} from "./componentPreviewVariants";
import getComponentDefaultProps from "./componentDefaultProps";

describe("Gallery", () => {
  it("compares editable inputs with adjacent buttons across border and focus treatments", async () => {
    window.location.hash = "#input";
    const user = userEvent.setup();
    render(<Gallery />);

    const comparison = within(screen.getByLabelText("Border and focus"));
    const cases = [
      ["Filled", "filled", false, false],
      ["Outline", "outline", false, false],
      ["Ghost", "ghost", false, false],
      ["With add-on", "outline", true, false],
      ["Invalid", "outline", false, true],
      ["Invalid with add-on", "outline", true, true],
    ] as const;

    for (const [label, appearance, framed, invalid] of cases) {
      const pair = within(
        comparison.getByRole("group", { name: `${label} border comparison` }),
      );
      const input = pair.getByRole<HTMLInputElement>("textbox", {
        name: `${label} search`,
      });
      const button = pair.getByRole("button", { name: "Search" });
      const surface = input.closest("[data-dn-typable]");

      expect(surface?.getAttribute("data-dn-appearance")).toBe(appearance);
      expect(button.getAttribute("data-dn-appearance")).toBe(appearance);
      expect(Boolean(input.closest(".dn-base-ui-input-frame"))).toBe(framed);
      expect(input.getAttribute("aria-invalid")).toBe(invalid ? "true" : null);
      expect(Boolean(input.closest(".dn-base-ui-field"))).toBe(invalid);
      if (invalid) {
        const message = pair.getByRole("alert");
        expect(message.textContent).toBe("Enter a valid search");
        expect(input.getAttribute("aria-describedby")).toContain(message.id);
      }
      await user.click(input);
      await user.type(input, "Iceland");
      expect(input.value).toBe("Iceland");
      await user.tab();
      expect(document.activeElement).toBe(button);
    }
  });

  it("keeps Table padding examples uniform across body cells", () => {
    window.location.hash = "#table";
    render(<Gallery />);
    const tables = within(screen.getByLabelText("padding")).getAllByRole(
      "table",
    );
    expect(
      tables
        .map((table) =>
          table
            .closest(".dn-base-ui-table-wrapper")
            ?.getAttribute("data-dn-padding"),
        )
        .sort(),
    ).toEqual(["lg", "md", "none", "sm"]);
    for (const table of tables) {
      const padding = table
        .closest(".dn-base-ui-table-wrapper")
        ?.getAttribute("data-dn-padding");
      for (const cell of within(table).getAllByRole("cell")) {
        expect(cell.getAttribute("data-dn-padding")).toBe(padding);
      }
    }
  });

  it.each(["table", "data-table"])(
    "shows meaningful vertical alignment comparisons for %s",
    (component) => {
      window.location.hash = `#${component}`;
      render(<Gallery />);

      const comparison = within(screen.getByLabelText("verticalAlign"));
      const tables = comparison.getAllByRole("table");
      expect(
        tables.map((table) =>
          table.getAttribute("data-dn-table-vertical-align"),
        ),
      ).toEqual(["top", "middle", "bottom"]);
      for (const table of tables) {
        const details = within(table).getByText("Public API").parentElement;
        expect(details?.textContent).toContain("Maya Chen");
      }
    },
  );

  it("keeps the ordinary Textarea specimen editable without controlled-field warnings", async () => {
    window.location.hash = "#textarea";
    const user = userEvent.setup();
    const consoleError = vi.spyOn(console, "error");
    try {
      render(<Gallery />);
      const textarea = within(screen.getByLabelText("Default")).getByRole(
        "textbox",
      ) as HTMLTextAreaElement;
      await user.clear(textarea);
      await user.type(textarea, "Updated notes");

      expect(textarea.value).toBe("Updated notes");
      expect(consoleError.mock.calls.flat().join(" ")).not.toContain(
        "without an `onChange` handler",
      );
      expect(consoleError.mock.calls.flat().join(" ")).not.toContain(
        "both value and defaultValue",
      );
    } finally {
      consoleError.mockRestore();
    }
  });

  it("shows a full View outline and a logical border edge", () => {
    window.location.hash = "#view";
    render(<Gallery />);

    const row = screen.getByLabelText("border");
    expect(row.querySelector('[data-dn-border="border"]')).toBeTruthy();
    expect(row.querySelector('[data-dn-border="block-end"]')).toBeTruthy();
  });

  it("shows Tabs with natural widths and equal widths", () => {
    window.location.hash = "#tabs";
    render(<Gallery />);

    const lists = within(screen.getByLabelText("equalWidth")).getAllByRole(
      "tablist",
    );
    expect(lists).toHaveLength(2);
    expect(lists[0].hasAttribute("data-dn-tabs-equal-width")).toBe(false);
    expect(lists[1].hasAttribute("data-dn-tabs-equal-width")).toBe(true);
  });

  it("lets the Badge dismissal example remove and restore its badge", async () => {
    window.location.hash = "#badge";
    const user = userEvent.setup();
    render(<Gallery />);

    const row = within(screen.getByLabelText("onDismiss"));
    expect(row.getByText("Applied filter")).toBeTruthy();
    await user.click(row.getByRole("button", { name: "Close" }));
    expect(row.queryByText("Applied filter")).toBeNull();
    await user.click(row.getByRole("button", { name: "Restore badge" }));
    expect(row.getByText("Applied filter")).toBeTruthy();
  });

  it("resizes the component sidebar by dragging or using the keyboard", async () => {
    window.location.hash = "#camera-preview";
    const user = userEvent.setup();
    render(<Gallery />);

    const rail = screen.getByRole("separator", {
      name: "Resize component sidebar",
    });
    const sidebar = screen.getByLabelText("Components", { exact: true });
    expect(rail.getAttribute("aria-controls")).toBe(sidebar.id);

    rail.focus();
    await user.keyboard("{Home}{ArrowRight}");
    const keyboardWidth = Number(rail.getAttribute("aria-valuemin")) + 16;
    expect(sidebar.style.width).toBe(`${keyboardWidth}px`);
    expect(rail.getAttribute("aria-valuenow")).toBe(String(keyboardWidth));

    fireEvent.pointerDown(rail, { button: 0, clientX: 100 });
    fireEvent.pointerMove(rail, { clientX: 140 });
    fireEvent.pointerUp(rail);
    fireEvent.pointerMove(rail, { clientX: 180 });
    expect(sidebar.style.width).toBe(`${keyboardWidth + 40}px`);
    expect(rail.getAttribute("aria-valuenow")).toBe(String(keyboardWidth + 40));

    await user.keyboard("{End}");
    expect(sidebar.style.width).toBe(`${rail.getAttribute("aria-valuemax")}px`);
  });

  it("moves between sidebar links with the keyboard without changing the current page", async () => {
    window.location.hash = "#camera-preview";
    const user = userEvent.setup();
    render(<Gallery />);

    const navigation = within(
      screen.getByRole("navigation", { name: "All components" }),
    );
    const links = navigation.getAllByRole("link");

    links[0].focus();
    expect(document.activeElement).toBe(links[0]);

    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(links[1]);
    expect(
      navigation
        .getByRole("link", { name: "CameraPreview" })
        .getAttribute("aria-current"),
    ).toBe("page");
    expect(window.location.hash).toBe("#camera-preview");
  });

  it("lists and renders CameraPreview with its image and caption", () => {
    window.location.hash = "#camera-preview";
    render(<Gallery />);

    const navigation = within(
      screen.getByRole("navigation", { name: "All components" }),
    );
    expect(
      navigation
        .getByRole("link", { name: "CameraPreview" })
        .getAttribute("href"),
    ).toBe("#camera-preview");

    const preview = within(screen.getByLabelText("Default"));
    expect(
      preview.getByRole("img", { name: "Mountains beside a lake" }),
    ).toBeTruthy();
    expect(preview.getByText("Trail camera")).toBeTruthy();
    expect(preview.getByText("Archive still")).toBeTruthy();
    expect(
      preview.queryByRole("button", { name: "Expand camera preview" }),
    ).toBeNull();
  });

  it("lets the CameraPreview media controls switch between play and pause", async () => {
    window.location.hash = "#camera-preview";
    const user = userEvent.setup();
    render(<Gallery />);

    expect(
      within(screen.getByLabelText("Default")).queryByRole("group", {
        name: "Media controls",
      }),
    ).toBeNull();

    const controls = within(
      within(screen.getByLabelText("showMediaControls")).getByRole("group", {
        name: "Media controls",
      }),
    );
    await user.click(controls.getByRole("button", { name: "Play" }));
    await user.click(controls.getByRole("button", { name: "Pause" }));
    expect(controls.getByRole("button", { name: "Play" })).toBeTruthy();
    expect(
      controls.getByRole("button", { name: "Rewind" }).hasAttribute("disabled"),
    ).toBe(true);
    expect(
      controls
        .getByRole("button", { name: "Fast forward" })
        .hasAttribute("disabled"),
    ).toBe(true);
  });

  it("shows a leading indicator and opens the trailing CameraPreview menu", async () => {
    window.location.hash = "#camera-preview";
    const user = userEvent.setup();
    render(<Gallery />);

    const start = screen.getByLabelText("childrenStart");
    expect(
      start.querySelector('.dn-base-ui-indicator[data-dn-color="success"]'),
    ).toBeTruthy();

    const end = within(screen.getByLabelText("childrenEnd"));
    await user.click(end.getByRole("button", { name: "Camera options" }));
    const menu = within(await screen.findByRole("menu"));
    expect(menu.getByRole("menuitem", { name: "Camera details" })).toBeTruthy();
  });

  it("labels each working-size button Working", () => {
    window.location.hash = "#button";
    render(<Gallery />);

    const row = within(screen.getByLabelText("Working size"));
    const buttons = row.getAllByRole("button", { name: "Working" });
    expect(buttons).toHaveLength(row.getAllByRole("button").length);
    for (const button of buttons) {
      expect(button.getAttribute("aria-busy")).toBe("true");
    }
  });

  it("gives every table example three columns and four body rows", () => {
    window.location.hash = "#table";
    render(<Gallery />);

    for (const table of screen.getAllByRole("table")) {
      expect(within(table).getAllByRole("columnheader")).toHaveLength(3);
      expect(within(table).getAllByRole("row")).toHaveLength(5);
      expect(
        within(table).getByRole("columnheader", { name: "Status" }),
      ).toBeTruthy();
    }
  });

  it("shows table radius choices with a border and excludes full rounding", () => {
    window.location.hash = "#table";
    render(<Gallery />);

    const radius = within(screen.getByLabelText("radius"));
    expect(radius.queryByText("full")).toBeNull();
    for (const table of radius.getAllByRole("table")) {
      expect(
        table
          .closest(".dn-base-ui-table-wrapper")
          ?.getAttribute("data-dn-border"),
      ).toBe("border");
    }
  });

  it("keeps visible switch text in one comparison while naming every switch", () => {
    window.location.hash = "#switch";
    render(<Gallery />);

    expect(screen.getAllByText("Enabled")).toHaveLength(1);
    const comparison = within(screen.getByLabelText("Text labels"));
    expect(comparison.getAllByRole("switch", { name: "Enabled" })).toHaveLength(
      2,
    );
    expect(
      screen.getAllByRole("switch", {
        name: /Enabled|Field label|Notifications/,
      }),
    ).toHaveLength(
      screen
        .getAllByRole("switch")
        .filter((control) => control.closest("[data-gallery-variant]")).length,
    );
  });

  it("marks declared defaults in generated and authored prop rows", () => {
    const defaultValues = (id: string, label: string) =>
      getComponentPreviewVariantRows(id)
        .find((row) => row.label === label)!
        .values.filter((value) => value.isDefault)
        .map((value) => value.label);

    expect(defaultValues("table", "padding")).toEqual(["md"]);
    expect(defaultValues("table", "verticalAlign")).toEqual(["top"]);
    expect(defaultValues("data-table", "verticalAlign")).toEqual([]);
    expect(defaultValues("window", "osControls")).toEqual(["none"]);
    expect(defaultValues("map-scale", "maxWidth")).toEqual(["120 px"]);
    expect(defaultValues("list", "ordered")).toEqual(["false"]);
    expect(defaultValues("chat-input", "submitEmphasis")).toEqual([]);
    expect(defaultValues("switch", "size")).toEqual([]);

    window.location.hash = "#table";
    render(<Gallery />);
    expect(
      within(screen.getByLabelText("padding")).getByText("md*"),
    ).toBeTruthy();
    expect(screen.queryByText("* Default value where available.")).toBeNull();
  });

  it("previews form action emphasis, colors, states, and wrapping", () => {
    window.location.hash = "#form-actions";
    render(<Gallery />);

    const defaults = within(screen.getByLabelText("Default"));
    expect(
      defaults
        .getByRole("button", { name: "Save" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("primary");
    expect(
      defaults
        .getByRole("button", { name: "Cancel" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("secondary");
    const emphases = within(
      screen.getByLabelText("Action emphasis"),
    ).getAllByRole("button", { name: "Save" });
    expect(
      emphases.map((button) => [
        button.getAttribute("data-dn-appearance"),
        button.getAttribute("data-dn-emphasis"),
      ]),
    ).toEqual([
      ["filled", "primary"],
      ["filled", "secondary"],
      ["outline", "primary"],
      ["outline", "secondary"],
      ["ghost", "primary"],
      ["ghost", "secondary"],
      ["ghost", "tertiary"],
    ]);
    expect(
      within(screen.getByLabelText("Action colors"))
        .getAllByRole("button", { name: "Save" })
        .map((button) => button.getAttribute("data-dn-color")),
    ).toEqual([
      "destructive",
      "warning",
      "success",
      "red",
      "yellow",
      "green",
      "blue",
      "purple",
    ]);
    const states = within(screen.getByLabelText("Action states"));
    expect(
      states.getByRole("button", { name: "Save" }).hasAttribute("disabled"),
    ).toBe(true);
    expect(
      states.getByRole("button", { name: "Saving" }).getAttribute("aria-busy"),
    ).toBe("true");
    expect(
      within(screen.getByLabelText("Wrapping")).getAllByRole("button"),
    ).toHaveLength(3);
  });

  it("previews Window-owned OS controls and removes standalone traffic lights", () => {
    expect(registeredComponentIds).not.toContain("mac-traffic-lights");
    const rows = getComponentPreviewVariantRows("window");
    expect(
      rows
        .find((row) => row.label === "osControls")
        ?.values.map((value) => value.props.osControls),
    ).toEqual(["none", "mac", "windows"]);
    expect(
      rows
        .find((row) => row.label === "maximized")
        ?.values.every((value) => value.props.osControls === "windows"),
    ).toBe(true);
    expect(
      rows.find((row) => row.label === "Tall header")?.values,
    ).toHaveLength(2);
  });

  it("uses a tall skeleton in each tall Window header", () => {
    window.location.hash = "#window";
    render(<Gallery />);
    const headers = screen
      .getByLabelText("Tall header")
      .querySelectorAll(".dn-base-ui-window-header-content");
    expect(headers).toHaveLength(2);
    for (const header of headers) {
      expect(header.textContent).toBe("");
      const skeleton = header.querySelector<HTMLElement>(
        ".dn-base-ui-skeleton",
      );
      expect(skeleton?.parentElement?.style.height).toBe("5rem");
      expect(skeleton?.style.height).toBe("100%");
    }
  });

  it("lets the zoom slider variant start at 50 and respond to arrow keys", async () => {
    window.location.hash = "#zoom";
    const user = userEvent.setup();
    render(<Gallery />);
    const row = screen.getByLabelText("slider");
    const slider = within(row).getByRole("slider", { name: "Zoom" });
    expect(slider.getAttribute("aria-valuenow")).toBe("50");

    slider.focus();
    await user.keyboard("{ArrowUp}");

    expect(slider.getAttribute("aria-valuenow")).toBe("51");
  });

  it("gives slider variants a readable width that fits narrow containers", () => {
    window.location.hash = "#slider";
    const { container } = render(<Gallery />);
    const sliders =
      container.querySelectorAll<HTMLElement>(".dn-base-ui-slider");

    expect(sliders.length).toBeGreaterThan(0);
    for (const slider of sliders) {
      const fixture = slider.closest<HTMLElement>(
        ".gallery-variant-values > *",
      );
      expect(fixture?.style.width).toBe("min(100%, 12rem)");
      expect(fixture?.style.minWidth).toBe("0");
    }
  });

  it.each([
    ["date-picker", "Delivery date", "date", "2026-11-26"],
    ["time-picker", "Start time", "time", "10:45"],
    ["color-picker", "Brand color", "text", "#abcdef"],
  ])("keeps %s preview selection interactive", (id, label, type, nextValue) => {
    window.location.hash = `#${id}`;
    render(<Gallery />);
    const input =
      id === "color-picker"
        ? screen.getAllByRole<HTMLInputElement>("textbox", { name: label })[0]!
        : screen.getAllByLabelText<HTMLInputElement>(label)[0]!;
    expect(input.type).toBe(type);
    fireEvent.change(input, { target: { value: nextValue } });
    expect(input.value).toBe(nextValue);
  });

  it("shows authored avatar content and the new finite presentation props", () => {
    const content = getComponentPreviewVariantRows("avatar").find(
      (row) => row.label === "Content",
    )!;
    expect(content.values.map(({ props }) => props.fallback)).toEqual([
      "",
      "S",
      "SPL",
      "S",
    ]);
    expect(content.values[3]?.props.src).toBe("/avatar.webp");
    expect(
      getComponentPreviewVariantRows("avatar")
        .find((row) => row.label === "Ring spacing")
        ?.values.map(({ props }) => [props.size, props.color]),
    ).toEqual([
      ["md", "blue"],
      ["lg", "blue"],
    ]);
    expect(
      getComponentPreviewVariantRows("avatar")
        .find((row) => row.label === "color")
        ?.values.map(({ label, props }) => [label, props.color]),
    ).toEqual([
      ["Destructive", "destructive"],
      ["Warning", "warning"],
      ["Success", "success"],
      ["Red", "red"],
      ["Yellow", "yellow"],
      ["Green", "green"],
      ["Blue", "blue"],
      ["Purple", "purple"],
    ]);
    expect(
      getComponentPreviewVariantRows("command")
        .find((row) => row.label === "backdrop")
        ?.values.map(({ props }) => props.backdrop),
    ).toEqual([false, true]);
    expect(
      getComponentPreviewVariantRows("spinner").some(
        (row) => row.label === "emphasis",
      ),
    ).toBe(true);
    expect(
      getComponentPreviewVariantRows("tooltip").some(
        (row) => row.label === "radius",
      ),
    ).toBe(true);
  });

  it("opens the Command preview without a visible backdrop when requested", async () => {
    window.location.hash = "#command";
    render(<Gallery />);
    fireEvent.click(
      screen.getByRole("button", { name: "Open without backdrop" }),
    );
    await screen.findByRole("dialog", { name: "Command palette" });
    expect(document.querySelector(".dn-base-ui-command-backdrop")).toBeNull();
  });

  it.each(["command", "popover", "preview-card"])(
    "shows every surface depth for %s",
    (id) => {
      const depth = getComponentPreviewVariantRows(id).find(
        (row) => row.label === "depth",
      );
      expect(depth?.values.map((value) => value.props.depth)).toEqual(
        densityDepths,
      );
    },
  );

  it("opens the Command preview at the selected depth", async () => {
    window.location.hash = "#command";
    render(<Gallery />);
    const depthExamples = within(screen.getByLabelText("depth"));
    fireEvent.click(
      depthExamples.getByRole("button", { name: "Open at depth -2" }),
    );
    const palette = await screen.findByRole("dialog", {
      name: "Command palette",
    });
    expect(palette.getAttribute("data-dn-depth")).toBe("-2");
    expect(screen.getByLabelText("Component preview").contains(palette)).toBe(
      true,
    );
  });

  beforeEach(() => {
    window.location.hash = "";
  });

  it("lets the well tab preview change selection on its contrasting default track", () => {
    window.location.hash = "#tabs";
    render(<Gallery />);
    const tabStyles = screen.getByLabelText("tabStyle");
    const well = tabStyles.querySelector(
      '[role="tablist"][data-dn-tabs-style="well"]',
    );
    expect(well?.getAttribute("data-dn-depth")).toBe("-1");
    const tabs = within(well as HTMLElement);
    const activity = tabs.getByRole("tab", { name: "Activity" });
    expect(activity.getAttribute("aria-selected")).toBe("false");
    fireEvent.click(activity);
    expect(activity.getAttribute("aria-selected")).toBe("true");
    expect(
      tabs.getByRole("tab", { name: "Files" }).getAttribute("aria-selected"),
    ).toBe("false");
  });

  it("shows bounded, selectable well tabs for overflow in both orientations", () => {
    window.location.hash = "#tabs";
    render(<Gallery />);

    const overflow = within(screen.getByLabelText("Overflow"));
    for (const orientation of ["Horizontal", "Vertical"]) {
      const list = overflow.getByRole("tablist", {
        name: `${orientation} overflow`,
      });
      const tabs = within(list);
      expect(tabs.getAllByRole("tab")).toHaveLength(12);
      expect(list.getAttribute("data-dn-orientation")).toBe(
        orientation.toLowerCase(),
      );
      expect(list.getAttribute("data-dn-tabs-style")).toBe("well");
      expect(tabs.getByRole("tab", { selected: true }).textContent).toBe(
        "Document 1",
      );
      const lastTab = tabs.getByRole("tab", { name: "Document 12" });
      fireEvent.click(lastTab);
      expect(lastTab.getAttribute("aria-selected")).toBe("true");
    }
  });

  it("shows how a list wrapper insets tabs without insetting their panels", () => {
    window.location.hash = "#tabs";
    render(<Gallery />);

    const examples = within(screen.getByLabelText("listWrapper"));
    const defaultList = examples.getByRole("tablist", {
      name: "Default tab strip",
    });
    const wrappedList = examples.getByRole("tablist", {
      name: "Padded tab strip",
    });
    expect(defaultList.closest(".dn-base-ui-tabs-list-wrapper")).toBeNull();

    const wrapper = wrappedList.closest(".dn-base-ui-tabs-list-wrapper")!;
    expect(
      wrapper.querySelector('[data-dn-padding="md"]')?.contains(wrappedList),
    ).toBe(true);
    const wrappedTabs = within(wrappedList.closest(".dn-base-ui-tabs")!);
    const panel = wrappedTabs.getByRole("tabpanel");
    expect(wrapper.contains(panel)).toBe(false);
    expect(panel.textContent).toBe("Project files");
    fireEvent.click(wrappedTabs.getByRole("tab", { name: "Activity" }));
    expect(wrappedTabs.getByRole("tabpanel").textContent).toBe(
      "Recent activity",
    );
  });

  it("shows text, leading, trailing, and accessible icon-only badges", () => {
    window.location.hash = "#badge";
    render(<Gallery />);

    const examples = screen.getByLabelText("Icon content");
    const badges = examples.querySelectorAll(".dn-base-ui-badge");
    expect(badges).toHaveLength(5);
    expect(badges[0]?.querySelector("svg")).toBeNull();
    expect(badges[1]?.firstElementChild?.querySelector("svg")).toBeTruthy();
    expect(badges[2]?.lastElementChild?.querySelector("svg")).toBeTruthy();
    expect(badges[3]?.querySelectorAll("svg")).toHaveLength(2);
    expect(
      within(examples)
        .getByRole("img", { name: "Complete" })
        .querySelector("svg"),
    ).toBeTruthy();
  });

  it("compares default filled badge icons and success icons across appearances", () => {
    window.location.hash = "#badge";
    render(<Gallery />);

    const examples = screen.getByLabelText("Colored icons");
    const badges = within(examples).getAllByText("Complete");
    expect(
      badges.map(({ dataset }) => [
        dataset.dnAppearance,
        dataset.dnColor,
        dataset.dnEmphasis,
      ]),
    ).toEqual([
      ["filled", "success", undefined],
      ["filled", undefined, undefined],
      ["filled", "red", undefined],
      ["outline", "success", "secondary"],
      ["ghost", "success", "secondary"],
    ]);
    for (const badge of badges) {
      expect(
        badge.querySelector('svg[aria-hidden="true"][stroke="currentColor"]'),
      ).toBeTruthy();
    }
  });

  it("compares circular icon-only badges across the full size scale", () => {
    window.location.hash = "#badge";
    render(<Gallery />);

    const examples = screen.getByLabelText("Icon only");
    const badges = within(examples).getAllByRole("img");
    expect(badges.map((badge) => badge.getAttribute("data-dn-size"))).toEqual([
      "2xs",
      "xs",
      "sm",
      "md",
      "lg",
      "xl",
      "2xl",
      "3xl",
    ]);
    for (const badge of badges) {
      expect(badge.hasAttribute("data-dn-icon-only")).toBe(true);
      expect(badge.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(1);
      expect(badge.textContent).toBe("");
      expect(badge.getAttribute("aria-label")).toBe(
        `Complete at ${badge.getAttribute("data-dn-size")}`,
      );
    }
  });

  it.each(["meter-linear", "meter-radial"])(
    "provides accessible readings and separate stacked fixtures for %s",
    (id) => {
      const rows = getComponentPreviewVariantRows(id);
      const readings = rows.find((row) => row.label === "Readings")!;
      expect(readings.values.map((value) => value.label)).toEqual([
        "Empty",
        "Full",
        "Over capacity",
      ]);
      const stacked = rows.find((row) => row.label === "Stacked quantities")!
        .values[0]!.props;
      const props = { ...getComponentDefaultProps(id, stacked), ...stacked };
      expect(props.value).toBeUndefined();
      expect(props.segments).toBeUndefined();
      expect(props.items).toHaveLength(3);
      expect(getComponentDefaultProps(id)["aria-label"]).toBeTruthy();
    },
  );

  it("uses a sweep-only partial arc in the radial meter gallery", () => {
    const arc = getComponentPreviewVariantRows("meter-radial").find(
      (row) => row.label === "Arc",
    )!;
    const partial = arc.values.find((value) => value.label === "Partial arc")!;

    expect(partial.props.sweepAngle).toBe(240);
    expect(arc.values.every((value) => !("startAngle" in value.props))).toBe(
      true,
    );
  });

  it("orders physical sizes and keeps compact sizes local to Avatar and MeterRadial", () => {
    const sizes = (id: string) =>
      getComponentPreviewVariantRows(id)
        .find((row) => row.label === "size")!
        .values.map((value) => value.props.size);
    const standardSizes = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"];

    expect(sizes("meter-linear")).toEqual(standardSizes);
    expect(sizes("meter-radial")).toEqual([
      "5xs",
      "4xs",
      "3xs",
      ...standardSizes,
    ]);

    expect(sizes("avatar")).toEqual(["5xs", "4xs", "3xs", ...standardSizes]);

    window.location.hash = "#meter-radial";
    render(<Gallery />);
    const meters = within(screen.getByLabelText("size")).getAllByRole("meter");
    expect(meters).toHaveLength(11);
    for (const meter of meters) {
      expect(
        meter
          .closest(".dn-base-ui-radial-meter")!
          .querySelector(".dn-base-ui-meter-center"),
      ).toBeNull();
    }
  });

  it.each(["meter-linear", "meter-radial", "progress", "slider"])(
    "offers independent ascending thickness choices for %s",
    (id) => {
      const thickness = getComponentPreviewVariantRows(id).find(
        (row) => row.label === "thickness",
      )!;
      expect(
        thickness.values.map((variant) => variant.props.thickness),
      ).toEqual(["sm", "md", "lg"]);
      expect(
        thickness.values.every((variant) => !("size" in variant.props)),
      ).toBe(true);
    },
  );

  it.each(["meter-linear", "meter-radial"])(
    "shows the full chart palette for scalar %s readings",
    (id) => {
      const colors = getComponentPreviewVariantRows(id).find(
        (row) => row.label === "color",
      )!;

      expect(colors.values.map((value) => value.props.color).sort()).toEqual(
        [
          "chart-1",
          "chart-2",
          "chart-3",
          "chart-4",
          "chart-5",
          "positive",
          "negative",
          "neutral",
          "destructive",
          "warning",
          "success",
          "red",
          "yellow",
          "green",
          "blue",
          "purple",
        ].sort(),
      );
    },
  );

  it.each(["navigation", "tabs", "tree"])(
    "shows %s item icons only in the leading icon comparison",
    (component) => {
      window.location.hash = `#${component}`;
      const { container } = render(<Gallery />);
      const comparison = screen.getByLabelText("Leading icon");
      const startIcon = `.dn-base-ui-${component}-start > svg[aria-hidden="true"]`;
      const endIcon = `.dn-base-ui-${component}-end > svg[aria-hidden="true"]`;
      const [withoutIcon, withIcon] = comparison.querySelector(
        ".gallery-variant-values",
      )!.children;

      expect(withoutIcon.querySelector(startIcon)).toBeNull();
      expect(withIcon.querySelector(startIcon)).toBeTruthy();
      expect(withoutIcon.querySelector(endIcon)).toBeTruthy();
      expect(withIcon.querySelector(endIcon)).toBeTruthy();
      expect(
        container.querySelectorAll(`[data-gallery-variant] ${startIcon}`),
      ).toHaveLength(1);
      expect(
        container.querySelectorAll(`[data-gallery-variant] ${endIcon}`),
      ).toHaveLength(2);
    },
  );

  it("compares the same wiki tree with and without chevron space", () => {
    window.location.hash = "#tree";
    render(<Gallery />);

    const examples = within(screen.getByLabelText("Chevron spacing"));
    const visible = examples.getByRole("treegrid", {
      name: "Wiki with chevrons",
    });
    const hidden = examples.getByRole("treegrid", {
      name: "Wiki without chevrons",
    });
    for (const tree of [visible, hidden]) {
      expect(within(tree).getByRole("row", { name: "Company" })).toBeTruthy();
      expect(
        within(tree).getByRole("row", { name: "About Aster" }),
      ).toBeTruthy();
      expect(within(tree).getByText("🏢")).toBeTruthy();
      expect(within(tree).getByText("📖")).toBeTruthy();
    }
    expect(visible.querySelector(".dn-base-ui-tree-chevron-icon")).toBeTruthy();
    expect(
      visible.querySelector(".dn-base-ui-tree-chevron-spacer"),
    ).toBeTruthy();
    expect(hidden.querySelector(".dn-base-ui-tree-chevron-icon")).toBeNull();
    expect(hidden.querySelector(".dn-base-ui-tree-chevron-spacer")).toBeNull();
  });

  it("uses a breadcrumb and roomy Separator for the shared page header", () => {
    window.location.hash = "#checkbox-group";
    const { container } = render(<Gallery />);
    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });

    expect(within(breadcrumb).getByText("Forms")).toBeTruthy();
    expect(
      within(breadcrumb)
        .getByText("CheckboxGroup")
        .getAttribute("aria-current"),
    ).toBe("page");
    expect(within(breadcrumb).queryByRole("link")).toBeNull();
    expect(
      screen.getByRole("heading", { level: 1, name: "CheckboxGroup" }).style
        .clip,
    ).toBe("rect(0px, 0px, 0px, 0px)");
    expect(
      container
        .querySelector("article > [role=separator]")
        ?.getAttribute("data-dn-separator-gap"),
    ).toBe("lg");
  });

  it("uses monospace for prop names and values without changing example copy", () => {
    window.location.hash = "#checkbox-group";
    render(<Gallery />);
    const sizes = within(screen.getByLabelText("size"));

    expect(sizes.getByText("size").style.fontFamily).toBe(
      "var(--dn-font-family-mono)",
    );
    expect(sizes.getByText("sm").style.fontFamily).toBe(
      "var(--dn-font-family-mono)",
    );
    expect(sizes.getAllByText("First")[0]?.style.fontFamily).toBe("");
  });

  it("keeps compact prop headings beside their grouped values", () => {
    window.location.hash = "#checkbox";
    render(<Gallery />);

    ["Default", "States", "emphasis", "fieldOrientation", "size"].forEach(
      (name) => {
        const row = screen.getByLabelText(name);
        const heading = row.querySelector(":scope > .gallery-variant-name");
        const values = row.querySelector(":scope > .gallery-variant-values");

        expect(row.classList.contains("gallery-variant")).toBe(true);
        expect(heading?.textContent).toBe(name);
        expect(heading?.getAttribute("data-dn-size")).toBe("sm");
        expect(values?.querySelector(".dn-base-ui-checkbox")).toBeTruthy();
      },
    );
  });

  it.each([
    ["input", "Project name"],
    ["number-input", "Width in pixels"],
  ])("shows visible labels for %s field orientations", (id, label) => {
    window.location.hash = `#${id}`;
    render(<Gallery />);

    const row = within(screen.getByLabelText("fieldOrientation"));
    expect(row.getAllByText(label, { selector: "label" })).toHaveLength(2);
    expect(
      row
        .getAllByRole("textbox", { name: label })
        .map((control) =>
          control
            .closest(".dn-base-ui-field")
            ?.getAttribute("data-dn-field-orientation"),
        ),
    ).toEqual(expect.arrayContaining(["horizontal", "vertical"]));
  });

  it.each(["checkbox-cards", "radio-cards", "checkbox-group"])(
    "shows associated labels for %s field orientations",
    (id) => {
      window.location.hash = `#${id}`;
      render(<Gallery />);

      const row = within(screen.getByLabelText("fieldOrientation"));
      const labels = row.getAllByText("Field label", { selector: "label" });
      expect(labels).toHaveLength(2);
      expect(
        labels.map((label) =>
          label
            .closest(".dn-base-ui-field")
            ?.getAttribute("data-dn-field-orientation"),
        ),
      ).toEqual(expect.arrayContaining(["horizontal", "vertical"]));
      for (const label of labels) {
        const control = document.getElementById(
          (label as HTMLLabelElement).htmlFor,
        );
        expect(control).toBeTruthy();
        expect(control?.getAttribute("aria-labelledby")).toContain(label.id);
      }
    },
  );

  it.each([
    ["checkbox-cards", "Default", "checkbox"],
    ["radio-cards", "Default", "radio"],
  ])("shows interactive card options on #%s", (id, rowLabel, role) => {
    window.location.hash = `#${id}`;
    render(<Gallery />);

    const row = screen.getByLabelText(rowLabel);
    const cards = Array.from(row.querySelectorAll("[data-dn-choice-card]"));
    const [first, second, disabled] = cards;
    expect(cards).toHaveLength(3);
    expect(cards.every((card) => card.getAttribute("role") === role)).toBe(
      true,
    );
    expect(first?.getAttribute("aria-checked")).toBe("true");
    expect(second?.getAttribute("aria-checked")).toBe("false");
    expect(disabled?.getAttribute("aria-disabled")).toBe("true");

    fireEvent.click(disabled!);
    expect(disabled?.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(second!);
    expect(second?.getAttribute("aria-checked")).toBe("true");
  });

  it.each([
    "checkbox",
    "checkbox-group",
    "radio-group",
    "checkbox-cards",
    "radio-cards",
  ])("shows subtitle content on #%s", (id) => {
    window.location.hash = `#${id}`;
    render(<Gallery />);

    const row = within(screen.getByLabelText("subtitle"));
    const subtitles = row.getAllByText(
      "Receive a weekly summary of workspace activity.",
    );
    expect(subtitles).toHaveLength(id.endsWith("cards") ? 2 : 1);
    expect(
      row.getAllByRole(id.startsWith("radio") ? "radio" : "checkbox", {
        name: /Receive a weekly summary of workspace activity/,
      }),
    ).toHaveLength(id.endsWith("cards") ? 2 : 1);
  });

  it.each(["checkbox-cards", "radio-cards"])(
    "shows custom card content with icons on #%s",
    (id) => {
      window.location.hash = `#${id}`;
      render(<Gallery />);

      const row = within(screen.getByLabelText("content"));
      const cards = row.getAllByRole(
        id.startsWith("radio") ? "radio" : "checkbox",
      );
      expect(cards).toHaveLength(3);
      for (const card of cards) {
        expect(card.querySelector('svg[aria-hidden="true"]')).toBeTruthy();
        expect(card.textContent).toContain("Custom workspace content");
      }
    },
  );

  it("covers every built indexed component and lists them alphabetically", () => {
    expect(registeredComponentIds.sort()).toEqual(
      builtComponents.map((component) => component.id).sort(),
    );
    expect(Object.keys(finitePreviewPropsByComponent).sort()).toEqual(
      builtComponents.map((component) => component.id).sort(),
    );
    builtComponents.forEach((component) => {
      const rowsByPropName = new Map(
        getComponentPreviewVariantRows(component.id).map((row) => [
          row.label.toLocaleLowerCase(),
          row,
        ]),
      );
      finitePreviewPropsByComponent[component.id]
        .filter((prop) => prop.values.length > 0)
        // The shared appearance and emphasis examples render these axes together.
        .filter(
          (prop) =>
            !(
              (component.id === "button" || component.id === "toggle") &&
              (prop.name === "appearance" || prop.name === "emphasis")
            ),
        )
        .forEach((prop) => {
          const row = rowsByPropName.get(prop.name.toLocaleLowerCase());
          expect(row).toBeTruthy();
          expect(
            [
              ...new Set(
                row?.values.map((variant) => variant.props[prop.name]),
              ),
            ].sort(),
          ).toEqual([...prop.values].sort());
        });
    });
    render(<Gallery />);
    expect(
      screen
        .getByRole("navigation", { name: "All components" })
        .querySelectorAll("a"),
    ).toHaveLength(alphabetizedBuiltComponents.length);
    expect(
      [
        ...screen
          .getByRole("navigation", { name: "All components" })
          .querySelectorAll("a"),
      ].map((link) => link.textContent),
    ).toEqual(alphabetizedBuiltComponents.map((component) => component.name));
  });

  it("accounts for each Density-owned prop in the component examples", () => {
    // These props connect the specimen to the caller's DOM, form, or ref.
    const integrationProps = new Set([
      "className",
      "form",
      "id",
      "listProps",
      "listRef",
      "name",
      "style",
    ]);
    const examplesMissing: string[] = [];
    const unknownDeclarations: string[] = [];

    for (const component of componentApiMetadata.components) {
      const entry = builtComponents.find(({ name }) => name === component.name);
      if (!entry) {
        if (component.props.length > 0) examplesMissing.push(component.name);
        continue;
      }

      const rows = getComponentPreviewVariantRows(entry.id);
      const exampleProps = new Set<string>();
      const declaredProps = new Set(
        rows.flatMap(({ demonstrates }) => demonstrates ?? []),
      );

      for (const row of rows) {
        for (const { props } of row.values) {
          const renderedProps = {
            ...getComponentDefaultProps(entry.id, props),
            ...props,
          };
          for (const [name, value] of Object.entries(renderedProps)) {
            // Callback examples explicitly declare the behavior their fixtures demonstrate.
            if (
              value !== undefined &&
              value !== null &&
              typeof value !== "function"
            ) {
              exampleProps.add(name);
            }
          }
        }
      }

      const ownedProps = new Set(component.props.map(({ name }) => name));
      for (const name of ownedProps) {
        const prop = `${component.name}.${name}`;
        if (
          !integrationProps.has(name) &&
          !exampleProps.has(name) &&
          !declaredProps.has(name)
        ) {
          examplesMissing.push(prop);
        }
      }
      for (const name of declaredProps) {
        if (!ownedProps.has(name))
          unknownDeclarations.push(`${component.name}.${name}`);
      }
    }

    expect(examplesMissing).toEqual([]);
    expect(unknownDeclarations).toEqual([]);
  });

  it("renders all Command preview rows", () => {
    window.location.hash = "#command";
    const { container } = render(<Gallery />);
    const labels = Array.from(
      container.querySelectorAll("[data-gallery-variant]"),
      (row) => row.getAttribute("aria-label"),
    );

    expect(labels).toEqual(
      getComponentPreviewVariantRows("command").map(({ label }) => label),
    );
  });

  it.each(["badge", "button", "close", "text", "view"])(
    "gives the %s visibility specimens a shared, focusable reveal host",
    (id) => {
      window.location.hash = `#${id}`;
      render(<Gallery />);
      const host = screen.getByRole("group", { name: "Visibility examples" });

      expect(host.hasAttribute("data-dn-reveal")).toBe(true);
      expect(host.tabIndex).toBe(0);
      expect(
        host.querySelector('[data-dn-reveal-target="hover"]'),
      ).toBeTruthy();
      expect(
        host.querySelector('[data-dn-reveal-target="not-hover"]'),
      ).toBeTruthy();
    },
  );

  it("activates and selects DataTable rows independently", async () => {
    window.location.hash = "#data-table";
    const user = userEvent.setup();
    render(<Gallery />);
    const example = within(
      screen.getByLabelText("Row activation and selection"),
    );

    const grace = example.getByRole("row", { name: /Grace Hopper/ });
    await user.hover(grace);
    expect(example.getByText("Hovering Grace Hopper.")).toBeTruthy();
    await user.hover(example.getByText("Viewing Ada Lovelace. 1 selected."));
    expect(example.queryByText("Hovering Grace Hopper.")).toBeNull();
    await user.click(grace);
    expect(grace.getAttribute("aria-current")).toBe("true");
    expect(example.getByText("Viewing Grace Hopper. 1 selected.")).toBeTruthy();

    await user.click(
      example.getByRole("checkbox", { name: "Select row grace" }),
    );
    expect(example.getByText("Viewing Grace Hopper. 2 selected.")).toBeTruthy();
  });

  it("expands and collapses nested DataTable rows", async () => {
    window.location.hash = "#data-table";
    const user = userEvent.setup();
    render(<Gallery />);
    const example = within(screen.getByLabelText("Nested rows"));

    expect(
      example.queryByRole("row", { name: /Design specification/ }),
    ).toBeNull();
    await user.click(
      example.getByRole("button", { name: "Expand row projects" }),
    );
    expect(
      example.getByRole("row", { name: /Design specification/ }),
    ).toBeTruthy();
    await user.click(
      example.getByRole("button", { name: "Collapse row projects" }),
    );
    expect(
      example.queryByRole("row", { name: /Design specification/ }),
    ).toBeNull();
  });

  it("shows separate pointer hover and keyboard activation for Table rows", async () => {
    window.location.hash = "#table";
    const user = userEvent.setup();
    render(<Gallery />);
    const example = within(screen.getByLabelText("Row details"));
    const row = example.getByRole("row", { name: /Alpha/ });

    await user.hover(row);
    expect(example.getByText("Hovering Alpha.")).toBeTruthy();
    await user.hover(example.getByText("Viewing Gamma."));
    expect(example.queryByText("Hovering Alpha.")).toBeNull();

    row.focus();
    await user.keyboard("{Enter}");
    expect(example.getByText("Viewing Alpha.")).toBeTruthy();
    expect(row.getAttribute("aria-current")).toBe("true");
  });

  it("shows a DataTable that scrolls internally and one that scrolls with its container", () => {
    window.location.hash = "#data-table";
    render(<Gallery />);
    const examples = within(screen.getByLabelText("scroll"));
    const [internal, external] = examples.getAllByRole("table");
    expect(examples.getByText("Table scrolls*")).toBeTruthy();
    expect(examples.getByText("Container scrolls")).toBeTruthy();

    const viewportSelector = ".dn-base-ui-scroll-area-viewport";
    const internalViewport = internal.closest(viewportSelector);
    const externalViewport = external.closest(viewportSelector);
    expect(internalViewport).toBeTruthy();
    expect(externalViewport).toBeTruthy();
    expect(
      internal.closest(".dn-base-ui-data-table")?.contains(internalViewport),
    ).toBe(true);
    expect(
      external.closest(".dn-base-ui-data-table")?.contains(externalViewport),
    ).toBe(false);
  });

  it("switches and closes document tabs", async () => {
    window.location.hash = "#tabs";
    const user = userEvent.setup();
    render(<Gallery />);
    const example = within(screen.getByLabelText("Switch and close tabs"));

    await user.click(example.getByRole("tab", { name: "Specification" }));
    expect(example.getByRole("tabpanel").textContent).toBe(
      "Design specification",
    );
    await user.click(example.getByRole("button", { name: "Close" }));
    expect(example.queryByRole("tab", { name: "Specification" })).toBeNull();
    expect(example.getByRole("tabpanel").textContent).toBe("Project notes");
  });

  it("keeps Tree selection separate from the open file and branch expansion", async () => {
    window.location.hash = "#tree";
    const user = userEvent.setup();
    // jsdom lacks CSS.escape. The fixture's item IDs need no escaping.
    vi.stubGlobal("CSS", { escape: (value: string) => value });
    try {
      render(<Gallery />);
      const tree = within(
        screen.getByRole("treegrid", { name: "Project files" }),
      );

      const openFile = tree.getByRole("row", { name: "index.ts" });
      expect(openFile.getAttribute("aria-current")).toBe("true");
      expect(openFile.getAttribute("aria-selected")).toBe("false");
      await user.click(openFile);
      expect(openFile.getAttribute("aria-selected")).toBe("true");

      await user.click(tree.getByRole("button", { name: "Collapse src" }));
      expect(tree.queryByRole("row", { name: "index.ts" })).toBeNull();
      await user.click(tree.getByRole("button", { name: "Expand src" }));
      expect(
        tree
          .getByRole("row", { name: "index.ts" })
          .getAttribute("aria-current"),
      ).toBe("true");
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("renders Alert color values only from generated component metadata", () => {
    const alertRows = getComponentPreviewVariantRows("alert");

    expect(alertRows.filter((row) => row.label === "color")).toHaveLength(1);
    expect(alertRows.some((row) => row.label === "Colors")).toBe(false);
  });

  it("shows Field size scopes with inherited controls and explicit child overrides", () => {
    window.location.hash = "#field";
    render(<Gallery />);
    const sizeExamples = screen.getByLabelText("size");
    const inputs = within(sizeExamples).getAllByRole("textbox", {
      name: "Field label",
    });
    expect(inputs).toHaveLength(8);
    expect(
      inputs.map((input) =>
        input.closest(".dn-base-ui-field")?.getAttribute("data-dn-size"),
      ),
    ).toEqual(["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"]);
    expect(inputs.every((input) => !input.hasAttribute("data-dn-size"))).toBe(
      true,
    );
    expect(screen.queryByLabelText("Select sizes")).toBeNull();
    expect(screen.queryByLabelText("Switch sizes")).toBeNull();
    const override = within(
      screen.getByLabelText("Child size override"),
    ).getByRole("textbox", { name: "Large control" });
    expect(
      override.closest(".dn-base-ui-field")?.getAttribute("data-dn-size"),
    ).toBe("sm");
    expect(override.getAttribute("data-dn-size")).toBe("lg");
  });

  it("shows each Field hint placement once in horizontal examples", () => {
    window.location.hash = "#field";
    render(<Gallery />);

    const examples = screen.getByLabelText("hintPlacement");
    const controls = within(examples).getAllByRole("textbox", {
      name: "Field label",
    });
    expect(controls).toHaveLength(2);
    expect(
      controls.map((control) =>
        control
          .closest(".dn-base-ui-field")
          ?.getAttribute("data-dn-field-orientation"),
      ),
    ).toEqual(["horizontal", "horizontal"]);
    expect(within(examples).getAllByText("Helpful hint")).toHaveLength(2);
  });

  it("shows each Field control alignment once in horizontal examples", () => {
    window.location.hash = "#field";
    render(<Gallery />);
    const examples = screen.getByLabelText("controlAlign");
    const controls = within(examples).getAllByRole("switch", {
      name: "Email notifications",
    });
    expect(controls).toHaveLength(2);
    expect(
      controls.map((control) =>
        control
          .closest(".dn-base-ui-field")
          ?.getAttribute("data-dn-field-control-align"),
      ),
    ).toEqual(["start", "end"]);
    expect(
      controls.every(
        (control) =>
          control
            .closest(".dn-base-ui-field")
            ?.getAttribute("data-dn-field-orientation") === "horizontal",
      ),
    ).toBe(true);
  });

  it.each([
    [
      "accordion",
      ".dn-base-ui-accordion-header",
      ".dn-base-ui-accordion-header-start",
    ],
    ["heading", ".dn-base-ui-heading", ".dn-base-ui-heading-start"],
    ["alert", ".dn-base-ui-alert", ".dn-base-ui-alert__start"],
    ["toast", ".dn-base-ui-toast", ".dn-base-ui-toast__start"],
    ["list", ".dn-base-ui-list-item", ".dn-base-ui-list-item-start"],
  ])(
    "shows %s with and without a leading icon while retaining trailing content",
    (id, rootSelector, startSelector) => {
      window.location.hash = `#${id}`;
      render(<Gallery />);

      const examples = screen.getByLabelText("Leading icon");
      const components = [...examples.querySelectorAll(rootSelector)];
      expect(components).toHaveLength(2);
      expect(within(examples).getByText("Without leading icon")).toBeTruthy();
      expect(within(examples).getByText("With leading icon")).toBeTruthy();
      expect(components[0]?.querySelector(startSelector)).toBeNull();
      expect(
        components[1]?.querySelector(`${startSelector} svg[aria-hidden=true]`),
      ).toBeTruthy();
      expect(components.map((component) => component.textContent)).toEqual([
        "Section detailsDetails",
        "Section detailsDetails",
      ]);
    },
  );

  it("separates each subsequent prop group", () => {
    window.location.hash = "#button";
    const { container } = render(<Gallery />);
    const rows = [...container.querySelectorAll("[data-gallery-variant]")];

    expect(rows).toHaveLength(getComponentPreviewVariantRows("button").length);
    expect(rows[0]?.querySelector(":scope > [role=separator]")).toBeNull();
    rows.slice(1).forEach((row) => {
      expect(row.querySelector(":scope > [role=separator]")).toBeTruthy();
    });
  });

  it("opens List when following the former ListItem link", () => {
    window.location.hash = "#list-item";
    render(<Gallery />);

    expect(
      screen.getByRole("heading", { level: 1, name: "List" }),
    ).toBeTruthy();
  });

  it("renders one component page and follows direct component URLs", async () => {
    window.location.hash = "#button";
    render(<Gallery />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Button" }),
    ).toBeTruthy();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);

    window.location.hash = "#avatar";
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { level: 1, name: "Avatar" }),
      ).toBeTruthy(),
    );
  });

  it("uses representative timestamps in ChatMessage previews", () => {
    window.location.hash = "#chat-message";
    render(<Gallery />);

    expect(
      screen
        .getAllByText("10:42 AM")
        .every((timestamp) => timestamp.closest("time")),
    ).toBe(true);
  });

  it("uses loading placeholders for gallery-only surface content", () => {
    for (const componentId of ["view", "window"]) {
      window.location.hash = `#${componentId}`;
      const { unmount } = render(<Gallery />);

      expect(
        document.querySelectorAll(".dn-base-ui-skeleton").length,
      ).toBeGreaterThan(0);
      expect(screen.queryByText("Representative content")).toBeNull();
      unmount();
    }

    for (const componentId of ["dialog", "alert-dialog", "drawer"]) {
      const { children } = getComponentDefaultProps(componentId);
      expect((children as { type: unknown }).type).toBe(Skeleton);
    }
  });

  it("shows both separator styles in the Breadcrumb gallery", () => {
    window.location.hash = "#breadcrumb";
    render(<Gallery />);

    const examples = within(screen.getByLabelText("separator"));
    const trails = examples.getAllByRole("navigation", { name: "Breadcrumb" });
    expect(trails).toHaveLength(2);
    expect(trails.filter((trail) => trail.querySelector("svg"))).toHaveLength(
      1,
    );
    expect(examples.getAllByText("/")).toHaveLength(1);
  });

  it("places Separator gallery examples between loading placeholders", () => {
    window.location.hash = "#separator";
    render(<Gallery />);

    const examples = screen.getAllByRole("group", {
      name: "Separator example",
    });
    const orientations = examples.map((example) => {
      const separator = within(example).getByRole("separator");
      const orientation = separator.getAttribute("aria-orientation");
      expect(example.children).toHaveLength(3);
      expect(
        separator.previousElementSibling?.classList.contains(
          "dn-base-ui-skeleton",
        ),
      ).toBe(true);
      expect(
        separator.nextElementSibling?.classList.contains("dn-base-ui-skeleton"),
      ).toBe(true);
      expect(example.getAttribute("data-dn-orientation")).toBe(
        orientation === "vertical" ? "horizontal" : "vertical",
      );
      return orientation;
    });

    expect(orientations).toEqual(
      expect.arrayContaining(["horizontal", "vertical"]),
    );
    expect(screen.queryByText("Representative content")).toBeNull();
  });

  it("renders View preview instances as full-width rows", () => {
    window.location.hash = "#view";
    const { container } = render(<Gallery />);

    const instanceWrapper = container.querySelector(
      "[data-gallery-variant] > [data-dn-layout] > [data-dn-layout]",
    ) as HTMLElement;

    expect(instanceWrapper.style.flex).toBe("1 1 100%");
    expect(instanceWrapper.style.minWidth).toBe("0");
  });

  it("renders flex variants inside a bounded row with two content sizes", () => {
    window.location.hash = "#view";
    render(<Gallery />);

    const samples = within(screen.getByLabelText("flex")).getAllByRole(
      "group",
      { name: "Flex sizing sample" },
    );
    expect(
      samples.map((sample) =>
        Array.from(sample.children, (item) =>
          item.getAttribute("data-dn-flex"),
        ),
      ),
    ).toEqual([
      ["fill", "fill"],
      ["grow", "grow"],
      ["fixed", "fixed"],
    ]);
    for (const sample of samples) {
      expect(sample.getAttribute("data-dn-orientation")).toBe("horizontal");
      expect(within(sample).getByText("Files")).toBeTruthy();
      expect(within(sample).getByText("Project activity")).toBeTruthy();
    }
  });

  it("shows bounded grid track and item alignment examples", () => {
    window.location.hash = "#view";
    render(<Gallery />);

    for (const [prop, label] of [
      ["alignContent", "Grid content alignment sample"],
      ["justifyItems", "Grid item alignment sample"],
    ]) {
      const samples = within(screen.getByLabelText(prop)).getAllByRole(
        "group",
        { name: label },
      );
      expect(samples.length).toBeGreaterThan(1);
      for (const sample of samples) {
        expect(sample.getAttribute("data-dn-layout")).toBe("grid");
        expect(sample.style.height).toBe("12rem");
        expect(within(sample).getByText("D")).toBeTruthy();
      }
    }
  });

  it("compares View native overflow with content past the relevant axes", () => {
    window.location.hash = "#view";
    render(<Gallery />);

    for (const [prop, columns, tiles] of [
      ["overflow", 2, 4],
      ["overflowX", 2, 2],
      ["overflowY", 1, 2],
    ] as const) {
      const row = within(screen.getByLabelText(prop));
      const samples = row.getAllByRole("group", {
        name: "Native overflow sample",
      });
      expect(samples).toHaveLength(5);
      expect(row.getAllByText("Fitting content")).toHaveLength(2);
      expect(
        row.getAllByRole("button", { name: "Scroll to end" }),
      ).toHaveLength(2);
      for (const sample of samples) {
        const content = sample.firstElementChild as HTMLElement;
        expect(content.children).toHaveLength(tiles);
        expect(content.style.gridTemplateColumns).toContain(
          `repeat(${columns},`,
        );
      }
    }
  });

  it("uses concise decorative and timeline fixtures", () => {
    window.location.hash = "#indicator";
    const { unmount } = render(<Gallery />);
    expect(screen.queryByText("Representative content")).toBeNull();
    unmount();

    window.location.hash = "#badge";
    const badgeGallery = render(<Gallery />);
    expect(screen.getAllByText("Badge").length).toBeGreaterThan(0);
    badgeGallery.unmount();

    window.location.hash = "#timeline";
    const timelineGallery = render(<Gallery />);
    expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(3);
    timelineGallery.unmount();
  });

  it("shows every Button appearance and emphasis pair for normal, disabled, and selected states", () => {
    window.location.hash = "#button";
    render(<Gallery />);

    const expectedPairs = [
      ["filled", "primary"],
      ["outline", "primary"],
      ["ghost", "primary"],
      ["filled", "secondary"],
      ["outline", "secondary"],
      ["ghost", "secondary"],
      ["filled", "tertiary"],
      ["outline", "tertiary"],
      ["ghost", "tertiary"],
    ];
    const states = [
      { label: "Appearance and emphasis", disabled: false, selected: false },
      {
        label: "Disabled appearance and emphasis",
        disabled: true,
        selected: false,
      },
      {
        label: "Selected appearance and emphasis",
        disabled: false,
        selected: true,
      },
    ];

    for (const { label, disabled, selected } of states) {
      const example = within(screen.getByLabelText(label));
      const table = within(example.getByRole("table"));
      const buttons = table.getAllByRole("button");
      expect(
        buttons.map((button) => [
          button.getAttribute("data-dn-appearance"),
          button.getAttribute("data-dn-emphasis"),
        ]),
      ).toEqual(expectedPairs);
      for (const button of buttons) {
        expect(button.hasAttribute("disabled")).toBe(disabled);
        expect(button.hasAttribute("data-selected")).toBe(selected);
      }
      expect(table.queryByText("*")).toBeNull();
      expect(
        example.queryByText(/^NOTE: Tertiary filled and outline/),
      ).toBeNull();
    }
  });

  it("compares the same controls in three emphasis scopes", () => {
    window.location.hash = "#button";
    render(<Gallery />);

    const example = screen.getByLabelText("Property inheritance");
    const scopes = example.querySelectorAll<HTMLElement>(
      '[data-dn-border="border"]',
    );
    expect(
      Array.from(scopes, (scope) => scope.getAttribute("data-dn-emphasis")),
    ).toEqual(["primary", "secondary", "tertiary"]);
    for (const scope of scopes) {
      const controls = within(scope);
      expect(controls.getByText("Text").hasAttribute("data-dn-emphasis")).toBe(
        false,
      );
      for (const name of ["Button", "Toggle"]) {
        const control = controls.getByRole("button", { name });
        expect(control.hasAttribute("data-dn-emphasis")).toBe(false);
        expect(control.getAttribute("data-dn-appearance")).toBe("ghost");
      }
      expect(
        controls.getByRole("button", { name: "Toggle", pressed: false }),
      ).toBeTruthy();
    }
  });

  it("pairs every Button color with filled and outline treatments in the gallery", () => {
    const buttonRows = getComponentPreviewVariantRows("button");
    const colorRow = buttonRows.find((row) => row.label === "color");

    expect(colorRow?.values).toHaveLength(32);
    expect(colorRow?.values).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          props: {
            color: "destructive",
            appearance: "filled",
            emphasis: "primary",
          },
        }),
        expect.objectContaining({
          props: {
            color: "purple",
            appearance: "outline",
            emphasis: "secondary",
          },
        }),
      ]),
    );
  });

  it("compares square Button shapes with the same icon-only content", () => {
    window.location.hash = "#button";
    render(<Gallery />);
    const buttons = within(screen.getByLabelText("square")).getAllByRole(
      "button",
      { name: "Add item" },
    );
    expect(buttons).toHaveLength(2);
    for (const button of buttons) {
      expect(button.textContent).toBe("");
      expect(button.querySelector("svg")).toBeTruthy();
    }
  });

  it("uses Button copy in Button examples", () => {
    window.location.hash = "#button";
    render(<Gallery />);

    expect(
      screen.getAllByRole("button", { name: "Button" }).length,
    ).toBeGreaterThan(0);
    expect(screen.queryByText("Representative content")).toBeNull();
  });

  it("shows Button as native and non-native elements", () => {
    window.location.hash = "#button";
    render(<Gallery />);

    const elements = within(screen.getByLabelText("element"));
    const nativeButton = elements.getByRole("button", { name: "Button" });
    const submitButton = elements.getByRole("button", { name: "Submit" });
    const anchorButton = elements.getByRole("button", { name: "Anchor" });
    const spanButton = elements.getByRole("button", { name: "Span" });
    const divButton = elements.getByRole("button", { name: "Div" });

    expect(nativeButton.tagName).toBe("BUTTON");
    expect(nativeButton.getAttribute("type")).toBe("button");
    expect(submitButton.tagName).toBe("BUTTON");
    expect(submitButton.getAttribute("type")).toBe("submit");
    expect(anchorButton.tagName).toBe("A");
    expect(spanButton.tagName).toBe("SPAN");
    expect(divButton.tagName).toBe("DIV");
  });

  it.each([
    ["input", "textbox"],
    ["textarea", "textbox"],
    ["chat-input", "textbox"],
    ["combobox", "combobox"],
    ["field", "textbox"],
  ])("compares text content states on #%s", (id, role) => {
    window.location.hash = `#${id}`;
    render(<Gallery />);

    const row = within(screen.getByLabelText("Text content"));
    const [prefilled, placeholder, empty] =
      row.getAllByRole<HTMLInputElement>(role);
    expect(prefilled?.value).toBeTruthy();
    expect(prefilled?.getAttribute("placeholder")).toBeFalsy();
    expect(placeholder?.value).toBe("");
    expect(placeholder?.getAttribute("placeholder")).toBeTruthy();
    expect(empty?.value).toBe("");
    expect(empty?.getAttribute("placeholder")).toBeFalsy();
  });

  it("provides an independent tertiary ghost model picker in each ChatInput footer", async () => {
    const user = userEvent.setup();
    window.location.hash = "#chat-input";
    render(<Gallery />);

    const inputs = screen.getAllByRole("textbox", { name: "Message" });
    const pickers = inputs.map((input) =>
      within(input.parentElement!).getByRole("combobox", { name: "Model" }),
    );
    expect(pickers.length).toBeGreaterThan(1);
    for (const picker of pickers) {
      expect(picker.getAttribute("data-dn-emphasis")).toBe("tertiary");
      expect(picker.getAttribute("data-dn-appearance")).toBe("ghost");
      expect(picker.textContent).toBe("Fast");
    }

    await user.click(pickers[0]);
    await user.click(await screen.findByRole("option", { name: "Balanced" }));
    expect(pickers[0].textContent).toBe("Balanced");
    expect(pickers[1].textContent).toBe("Fast");
  });

  it("uses complete fixtures for Pagination, Combobox, Fade, and Avatar", () => {
    expect(getComponentDefaultProps("pagination")).toMatchObject({
      page: 2,
      totalPages: 5,
    });
    expect(getComponentDefaultProps("combobox")).toMatchObject({
      value: { title: "First", value: "first" },
    });
    expect(getComponentDefaultProps("avatar")).toMatchObject({
      alt: "Sam",
      fallback: "S",
    });

    window.location.hash = "#pagination";
    const paginationGallery = render(<Gallery />);
    expect(screen.getAllByText("Page 2 of 5").length).toBeGreaterThan(0);
    paginationGallery.unmount();

    window.location.hash = "#combobox";
    const comboboxGallery = render(<Gallery />);
    expect(
      screen.getAllByRole("combobox", { name: "Choice" }).length,
    ).toBeGreaterThan(0);
    comboboxGallery.unmount();

    window.location.hash = "#avatar";
    const avatarGallery = render(<Gallery />);
    expect(
      screen
        .getByLabelText("Delayed fallback")
        .querySelector(".dn-base-ui-avatar"),
    ).toBeTruthy();
    avatarGallery.unmount();

    window.location.hash = "#fade";
    const { container } = render(<Gallery />);
    const fadeHost = container.querySelector(".dn-base-ui-fade")
      ?.parentElement as HTMLElement;

    expect(fadeHost.style.position).toBe("relative");
    expect(fadeHost.style.minHeight).toBe("8rem");
  });

  it("compares short, default, and tall fades", () => {
    window.location.hash = "#fade";
    render(<Gallery />);

    const sizes = screen.getByLabelText("size");
    expect(
      Array.from(
        sizes.querySelectorAll<HTMLElement>(".dn-base-ui-fade"),
        (fade) => fade.style.getPropertyValue("--dn-fade-size"),
      ),
    ).toEqual(["24px", "", "112px"]);
  });

  it("labels the tooltip hover delay comparison", () => {
    window.location.hash = "#tooltip";
    render(<Gallery />);

    const delays = within(screen.getByLabelText("hoverDelay"));
    for (const delay of [150, 600, 1200]) {
      expect(
        delays.getByRole("button", { name: `Hover for ${delay} ms` }),
      ).toBeTruthy();
    }
  });

  it("renders ticker entries as separate marquee children", () => {
    window.location.hash = "#marquee";
    render(<Gallery />);

    const ticker = screen
      .getByLabelText("Default")
      .querySelector(".dn-base-ui-marquee-content");
    expect(Array.from(ticker!.children, (item) => item.textContent)).toEqual([
      "ASTER +1.4%",
      "NORTH -0.6%",
      "HELIO +2.1%",
    ]);
  });

  it("labels Spinner only in its orientation examples", () => {
    window.location.hash = "#spinner";
    render(<Gallery />);

    expect(
      within(screen.getByLabelText("Default")).queryByRole("status"),
    ).toBeNull();
    expect(
      within(screen.getByLabelText("orientation"))
        .getAllByRole("status")
        .every((spinner) => spinner.textContent?.includes("Loading results")),
    ).toBe(true);
    expect(
      within(screen.getByLabelText("orientation")).getAllByRole("status"),
    ).toHaveLength(2);
  });

  it("renders Stat examples with the Speed metric fixture", () => {
    window.location.hash = "#stat";
    render(<Gallery />);

    const orientations = within(screen.getByLabelText("orientation"))
      .getAllByText("Speed")
      .map((label) =>
        label
          .closest<HTMLElement>("[data-dn-orientation]")
          ?.getAttribute("data-dn-orientation"),
      );

    expect(orientations.sort()).toEqual(["horizontal", "vertical"]);
    expect(screen.getAllByText("100").length).toBeGreaterThan(0);
    expect(screen.getAllByText("mph").length).toBeGreaterThan(0);
  });

  it("renders a Toast Close control only for dismissable=true", () => {
    window.location.hash = "#toast";
    render(<Gallery />);

    const dismissableVariants = within(
      screen.getByLabelText("dismissable"),
    ).getAllByRole("status");

    expect(dismissableVariants).toHaveLength(2);
    expect(
      within(dismissableVariants[0]!).queryByRole("button", { name: "Close" }),
    ).toBeNull();
    expect(
      within(dismissableVariants[1]!).getByRole("button", { name: "Close" }),
    ).toBeTruthy();
  });

  it("shows Close appearance variants without a color variant", () => {
    window.location.hash = "#close";
    render(<Gallery />);

    expect(
      within(screen.getByLabelText("appearance")).getAllByRole("button", {
        name: "Close",
      }),
    ).toHaveLength(3);
    expect(screen.queryByLabelText("color")).toBeNull();
  });

  it("bounds ScrollArea examples and overflows content along each demonstrated axis", () => {
    window.location.hash = "#scroll-area";
    const { container } = render(<Gallery />);
    const samples = container.querySelectorAll<HTMLElement>(
      "article .dn-base-ui-scroll-area",
    );

    expect(samples.length).toBeGreaterThan(0);
    for (const sample of samples) {
      expect(sample.style.height).toBe("12rem");
      expect(sample.style.width).toBe("18rem");
      expect(sample.style.maxWidth).toBe("100%");
      expect(sample.parentElement?.style.minWidth).toBe("0");
      const content = sample.querySelector<HTMLElement>(
        ".dn-base-ui-scroll-area-content > div",
      )!;
      const isHorizontal = sample.classList.contains(
        "dn-base-ui-scroll-area-horizontal",
      );
      const isVertical = sample.classList.contains(
        "dn-base-ui-scroll-area-vertical",
      );
      expect(content.style.minWidth).toBe(isVertical ? "" : "28rem");
      expect(content.querySelectorAll("span")).toHaveLength(
        isHorizontal ? 6 : 12,
      );
    }

    const orientations = within(screen.getByLabelText("orientation"));
    expect(orientations.getByText("vertical*")).toBeTruthy();
    expect(orientations.getByText("horizontal")).toBeTruthy();
    expect(orientations.getByText("both")).toBeTruthy();
  });

  it("gives ResizeRail examples bounded adjacent panel context", () => {
    window.location.hash = "#resize-rail";
    render(<Gallery />);
    const samples = screen.getAllByRole("group", {
      name: "Resize rail example",
    });
    expect(samples).toHaveLength(3);
    const orientations = samples.map((sample) =>
      sample
        .querySelector(".dn-base-ui-resize-rail")
        ?.getAttribute("data-dn-resize-rail-orientation"),
    );
    expect(orientations[0]).toBe("vertical");
    expect(orientations.slice(1).sort()).toEqual(["horizontal", "vertical"]);
    for (const sample of samples) {
      expect(within(sample).getByText("Panel A")).toBeTruthy();
      expect(within(sample).getByText("Panel B")).toBeTruthy();
      expect(sample.style.height).toBe("10rem");
      expect(sample.style.width).toBe("18rem");
      expect(sample.style.maxWidth).toBe("100%");
      const railOrientation = sample
        .querySelector(".dn-base-ui-resize-rail")
        ?.getAttribute("data-dn-resize-rail-orientation");
      expect(sample.getAttribute("data-dn-orientation")).toBe(
        railOrientation === "horizontal" ? "vertical" : "horizontal",
      );
    }
  });

  it("renders visible Heading title and subtitle prop examples", () => {
    window.location.hash = "#heading";
    render(<Gallery />);
    const titleExamples = screen.getAllByLabelText("title");
    const subtitleExamples = screen.getAllByLabelText("subtitle");
    expect(titleExamples).toHaveLength(1);
    expect(subtitleExamples).toHaveLength(1);
    expect(
      within(titleExamples[0]!)
        .getByText("Workspace settings")
        .closest(".dn-base-ui-heading-title"),
    ).toBeTruthy();
    expect(
      within(subtitleExamples[0]!)
        .getByText("Manage how your team works")
        .closest(".dn-base-ui-heading-subtitle"),
    ).toBeTruthy();
  });

  it("renders Heading titles and Select selected values", () => {
    window.location.hash = "#heading";
    const headingGallery = render(<Gallery />);

    expect(screen.getAllByText("Component heading").length).toBeGreaterThan(0);
    headingGallery.unmount();

    window.location.hash = "#select";
    render(<Gallery />);
    const select = within(screen.getByLabelText("Default")).getByRole(
      "combobox",
    );

    expect(select.textContent).toContain("First");
    expect(select.textContent).not.toContain("Choose");
  });

  it("shows grouped Select options alongside the flat default", async () => {
    window.location.hash = "#select";
    render(<Gallery />);

    const flatSelect = within(screen.getByLabelText("Default")).getByRole(
      "combobox",
    );
    expect(flatSelect.textContent).toContain("First");
    const groupedSelect = within(
      screen.getByLabelText("Grouped items"),
    ).getByRole("combobox");
    expect(groupedSelect.textContent).toContain("Apple");

    fireEvent.click(groupedSelect);

    const fruits = await screen.findByRole("group", { name: "Fruits" });
    const vegetables = screen.getByRole("group", { name: "Vegetables" });
    expect(
      within(fruits)
        .getAllByRole("option")
        .map((option) => option.textContent),
    ).toEqual(["Apple", "Pear"]);
    expect(
      within(vegetables)
        .getAllByRole("option")
        .map((option) => option.textContent),
    ).toEqual(["Carrot", "Broccoli"]);
  });

  it("compares Select triggers with and without a leading icon", () => {
    window.location.hash = "#select";
    render(<Gallery />);

    const examples = within(screen.getByLabelText("Leading icon"));
    const [plain, withIcon] = examples.getAllByRole("combobox");
    expect(plain.querySelector(".dn-base-ui-list-item-start")).toBeNull();
    expect(
      withIcon.querySelector(
        '.dn-base-ui-list-item-start svg[aria-hidden="true"]',
      ),
    ).toBeTruthy();
    for (const trigger of [plain, withIcon]) {
      expect(trigger.textContent).toContain("First");
      expect(trigger.querySelector(".dn-base-ui-select-caret")).toBeTruthy();
    }
  });

  it("shows Select option icons in the selected value and popup", async () => {
    window.location.hash = "#select";
    render(<Gallery />);

    const trigger = within(screen.getByLabelText("Option icons")).getByRole(
      "combobox",
    );
    expect(trigger.textContent).toContain("Folder");
    expect(
      trigger.querySelector(".dn-base-ui-select-item-start svg"),
    ).toBeTruthy();

    fireEvent.click(trigger);
    const option = await screen.findByRole("option", { name: "File" });
    expect(
      option.querySelector(".dn-base-ui-select-item-start svg"),
    ).toBeTruthy();
  });

  it("renders the BarChart gallery without an invalid-data state", () => {
    window.location.hash = "#bar-chart";
    render(<Gallery />);

    expect(
      screen.getByRole("heading", { level: 1, name: "BarChart" }),
    ).toBeTruthy();
    expect(screen.queryByText("Chart data is invalid.")).toBeNull();
  });

  it("keeps chart data fixtures out of generated prop variants", () => {
    for (const componentId of [
      "area-chart",
      "bar-chart",
      "heatmap",
      "histogram",
      "line-chart",
      "pie-chart",
      "scatter-plot",
    ]) {
      expect(
        finitePreviewPropsByComponent[componentId]?.find(
          (prop) => prop.name === "data",
        )?.values,
      ).toEqual([]);
      expect(
        getComponentPreviewVariantRows(componentId).some(
          (row) => row.label === "data",
        ),
      ).toBe(false);
    }
  });

  it("compares the default, chart-wide, and per-cell Heatmap colors", () => {
    window.location.hash = "#heatmap";
    render(<Gallery />);
    const colors = within(screen.getByLabelText("Color modes"));

    expect(colors.getByText("Default color")).toBeTruthy();
    expect(colors.getByText("Chart-wide color")).toBeTruthy();
    expect(colors.getByText("Individual cell colors")).toBeTruthy();
    expect(
      Array.from(
        colors.getAllByLabelText("Study activity over fourteen weeks"),
        (chart) => chart.getAttribute("data-dn-chart-color"),
      ).filter(Boolean),
    ).toEqual(["chart-1", "chart-3", "chart-1"]);
  });

  it("uses one row for spark Heatmaps and seven for regular previews", () => {
    for (const row of getComponentPreviewVariantRows("heatmap")) {
      for (const variant of row.values) {
        const data = (variant.props.data ??
          getComponentDefaultProps("heatmap", variant.props)
            .data) as HeatmapDatum[];
        const rowCount = variant.props.spark === true ? 1 : 7;
        expect(data).toHaveLength(14 * rowCount);
        expect(new Set(data.map((cell) => cell.row)).size).toBe(rowCount);
        expect(new Set(data.map((cell) => cell.column)).size).toBe(14);
        if (variant.label === "Individual cell colors") {
          expect(
            data.filter((cell) => cell.color === "positive").length,
          ).toBeGreaterThan(49);
          for (const color of ["warning", "negative"]) {
            const accents = data.filter((cell) => cell.color === color);
            expect(accents.every((cell) => cell.value > 0)).toBe(true);
            expect(
              new Set(accents.map((cell) => cell.row)).size,
            ).toBeGreaterThan(1);
            expect(
              new Set(accents.map((cell) => cell.column)).size,
            ).toBeGreaterThan(1);
          }
        } else {
          expect(data.every((cell) => cell.color == null)).toBe(true);
        }
      }
    }
  });

  it.each([
    "preview-card",
    "popover",
    "tooltip",
    "dropdown-menu",
    "dialog",
    "drawer",
  ])("uses Density buttons for the %s preview triggers", (id) => {
    window.location.hash = `#${id}`;
    render(<Gallery />);

    for (const trigger of screen.getAllByRole("button", { name: "Open" })) {
      expect(trigger.tagName).toBe("BUTTON");
      expect(trigger.hasAttribute("data-dn-clickable")).toBe(true);
    }
    const disabledTrigger = within(screen.getByLabelText("Trigger")).getByRole(
      "button",
      { name: "Open" },
    );
    expect(disabledTrigger).toHaveProperty("disabled", true);
  });

  it.each([
    { id: "alert-dialog", role: "alertdialog" },
    { id: "dialog", role: "dialog" },
    { id: "drawer", role: "dialog" },
    { id: "popover", role: "dialog" },
  ])(
    "renders the custom close action in the $id preview",
    async ({ id, role }) => {
      window.location.hash = `#${id}`;
      const user = userEvent.setup();
      render(<Gallery />);
      const example = within(screen.getByLabelText("Header and close label"));

      await user.click(example.getByRole("button", { name: "Open" }));
      const popup = await screen.findByRole(role);
      await user.click(
        within(popup).getByRole("button", { name: "Close project details" }),
      );
      await waitFor(() => expect(screen.queryByRole(role)).toBeNull());
    },
  );

  it("shows grouped dropdown actions with two separators", async () => {
    const user = userEvent.setup();
    window.location.hash = "#dropdown-menu";
    render(<Gallery />);
    const example = within(screen.getByLabelText("Separators"));

    await user.click(example.getByRole("button", { name: "Open" }));
    const menu = await screen.findByRole("menu");
    expect(within(menu).getAllByRole("separator")).toHaveLength(2);
    expect(within(menu).getByRole("menuitem", { name: "Open" })).toBeTruthy();
    expect(within(menu).getByRole("menuitem", { name: "Share" })).toBeTruthy();
    expect(within(menu).getByRole("menuitem", { name: "Delete" })).toBeTruthy();
  });

  it("shows leading icons on a dropdown trigger and its items", async () => {
    const user = userEvent.setup();
    window.location.hash = "#dropdown-menu";
    render(<Gallery />);
    const example = within(screen.getByLabelText("Trigger and item icons"));
    const trigger = example.getByRole("button", { name: "Open" });
    expect(trigger.querySelector('svg[aria-hidden="true"]')).toBeTruthy();

    await user.click(trigger);
    const item = await screen.findByRole("menuitem", { name: "Open ⌘O" });
    expect(item.querySelector('svg[aria-hidden="true"]')).toBeTruthy();
  });

  it("opens dropdown items, follows links, and reveals nested actions", async () => {
    const user = userEvent.setup();
    window.location.hash = "#dropdown-menu";
    render(<Gallery />);
    const example = within(screen.getByLabelText("Default"));

    await user.click(example.getByRole("button", { name: "Open" }));
    expect(
      await screen.findByRole("menuitem", { name: "Rename" }),
    ).toBeTruthy();
    expect(
      screen
        .getByRole("menuitem", { name: "Documentation" })
        .getAttribute("href"),
    ).toBe("#dropdown-menu");
    await user.hover(screen.getByRole("menuitem", { name: "Share" }));
    expect(
      await screen.findByRole("menuitem", { name: "Copy link" }),
    ).toBeTruthy();
  });

  it("opens and filters the controlled Command gallery demo", async () => {
    window.location.hash = "#command";
    render(<Gallery />);

    fireEvent.click(
      within(screen.getByLabelText("Default")).getByRole("button", {
        name: "Open",
      }),
    );
    expect(
      await screen.findByRole("dialog", { name: "Command palette" }),
    ).toBeTruthy();

    fireEvent.change(within(screen.getByRole("dialog")).getByRole("combobox"), {
      target: { value: "settings" },
    });
    await waitFor(() =>
      expect(screen.getByRole("option", { name: "Settings" })).toBeTruthy(),
    );
    expect(screen.queryByRole("option", { name: "Open project" })).toBeNull();
  });

  it.each([
    ["Open with prefilled text", true, false],
    ["Open with placeholder", false, true],
    ["Open empty", false, false],
  ])(
    "previews the Command search state from %s",
    async (name, value, placeholder) => {
      window.location.hash = "#command";
      render(<Gallery />);

      fireEvent.click(screen.getByRole("button", { name }));
      const dialog = await screen.findByRole("dialog", {
        name: "Command palette",
      });
      const input = within(dialog).getByRole<HTMLInputElement>("combobox");
      expect(Boolean(input.value)).toBe(value);
      expect(Boolean(input.getAttribute("placeholder"))).toBe(placeholder);
    },
  );

  it("opens the component command from search or Cmd/Ctrl+K and navigates from it", async () => {
    const user = userEvent.setup();
    render(<Gallery />);
    const search = screen.getByRole("textbox", { name: "Jump to a component" });
    expect(search.getAttribute("placeholder")).toBe("Search...");
    await user.click(search);
    const input = await screen.findByPlaceholderText("Jump to a component…");
    await waitFor(() => expect(document.activeElement).toBe(input));
    expect(screen.getByLabelText("Component preview").contains(input)).toBe(
      false,
    );
    fireEvent.change(input, { target: { value: "Avatar" } });
    fireEvent.click(screen.getAllByText("Avatar").at(-1)!);
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { level: 1, name: "Avatar" }),
      ).toBeTruthy(),
    );

    search.focus();
    await user.keyboard("{Enter}");
    expect(
      await screen.findByPlaceholderText("Jump to a component…"),
    ).toBeTruthy();
    await user.keyboard("{Escape}");
    await waitFor(() => expect(document.activeElement).toBe(search));

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(
      await screen.findByPlaceholderText("Jump to a component…"),
    ).toBeTruthy();
  });

  it("uses base UI shell components", () => {
    const { container } = render(<Gallery />);
    const sidebar = screen.getByLabelText("Components");
    const preview = screen.getByLabelText("Component preview");
    expect(sidebar.getAttribute("data-dn-depth")).toBe("-1");
    expect(sidebar.style.flex).toBe("0 0 auto");
    expect(sidebar.style.width).toBe("fit-content");
    expect(sidebar.style.height).toBe("100%");
    expect(sidebar.style.position).toBe("sticky");
    expect(preview.getAttribute("data-dn-depth")).toBe("0");
    expect(screen.queryByText("Components")).toBeNull();
    expect(screen.getByRole("link", { name: "Accordion" }).className).toContain(
      "dn-base-ui-list-item",
    );
    expect(container.querySelector(".gallery-sidebar")).toBeNull();
  });

  it("puts the grouped palette selector after component search", async () => {
    const user = userEvent.setup();
    render(<Gallery />);
    const toolbar = within(
      screen.getByRole("toolbar", { name: "Component preview controls" }),
    );
    const theme = toolbar.getByRole("combobox", { name: "Theme" });
    expect(
      toolbar.getByRole("heading", { name: "Component preview", level: 2 }),
    ).toBeTruthy();
    expect(toolbar.queryByRole("combobox", { name: "Color mode" })).toBeNull();
    await user.tab();
    expect(document.activeElement).toBe(
      toolbar.getByRole("textbox", { name: "Jump to a component" }),
    );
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
    expect(within(light).getAllByRole("option")[0].textContent).toBe(
      "Density Modern light",
    );
    expect(within(dark).getAllByRole("option")[0].textContent).toBe(
      "Density Modern",
    );
  });

  it("keeps the shell dark through OS changes without changing the component palette", async () => {
    const user = userEvent.setup();
    const systemPreference = Object.assign(new EventTarget(), {
      matches: false,
    });
    vi.stubGlobal("matchMedia", vi.fn().mockReturnValue(systemPreference));
    try {
      const { unmount } = render(<Gallery />);
      const theme = screen.getByRole("combobox", { name: "Theme" });
      const preview = screen.getByLabelText("Component preview");
      expect(preview.dataset.dnTheme).toBe("density-modern-dark");
      expect(document.body.dataset.dnTheme).toBe("density-modern-dark");
      await user.click(theme);
      await user.click(
        await screen.findByRole("option", { name: "Density Modern" }),
      );
      act(() => {
        systemPreference.matches = true;
        systemPreference.dispatchEvent(new Event("change"));
      });
      expect(preview.dataset.dnTheme).toBe("density-modern-dark");
      expect(document.body.dataset.dnTheme).toBe("density-modern-dark");
      act(() => {
        systemPreference.matches = false;
        systemPreference.dispatchEvent(new Event("change"));
      });
      expect(preview.dataset.dnTheme).toBe("density-modern-dark");
      expect(document.body.dataset.dnTheme).toBe("density-modern-dark");
      unmount();
      expect(document.body.dataset.dnTheme).toBeUndefined();
    } finally {
      // cspell:ignore unstub
      vi.unstubAllGlobals();
    }
  });

  it("selects Redmond then an explicit dark palette without recoloring the shell", async () => {
    const user = userEvent.setup();
    render(<Gallery />);
    const theme = screen.getByRole("combobox", { name: "Theme" });
    const defaultTheme = document.body.dataset.dnTheme;
    const preview = screen.getByLabelText("Component preview");
    expect(theme.textContent).toBe("Density Modern");
    await user.click(theme);
    await user.click(await screen.findByRole("option", { name: "Redmond 95" }));
    expect(document.body.dataset.dnTheme).toBe(defaultTheme);
    expect(preview.dataset.dnTheme).toBe("density-redmond-95");
    await user.click(theme);
    await user.click(
      await screen.findByRole("option", { name: "Density Modern" }),
    );
    expect(preview.dataset.dnTheme).toBe("density-modern-dark");
  });

  it("toggles document debug mode from the preview header and cleans up", () => {
    const { unmount } = render(<Gallery />);
    const debug = screen.getByRole("checkbox", { name: "Debug" });
    expect(debug.getAttribute("aria-checked")).toBe("false");

    fireEvent.click(debug);
    expect(debug.getAttribute("aria-checked")).toBe("true");
    expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(true);
    fireEvent.click(debug);
    expect(debug.getAttribute("aria-checked")).toBe("false");
    expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(false);
    fireEvent.click(debug);
    unmount();
    expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(false);
  });
});

it("previews DataTable selection, semantic colors, and shared states", () => {
  window.location.hash = "#data-table";
  render(<Gallery />);
  const selection = within(screen.getByLabelText("Selection"));
  expect(
    selection
      .getByRole("checkbox", { name: "Select all rows" })
      .getAttribute("aria-checked"),
  ).toBe("mixed");
  fireEvent.click(selection.getByRole("checkbox", { name: "Select all rows" }));
  expect(
    selection
      .getByRole("checkbox", { name: "Select row grace" })
      .getAttribute("aria-checked"),
  ).toBe("true");
  const colors = within(screen.getByLabelText("Semantic colors"));
  expect(
    colors
      .getByRole("cell", { name: "Ada Lovelace" })
      .closest("tr")
      ?.getAttribute("data-dn-color"),
  ).toBe("destructive");
  expect(
    colors.getByRole("cell", { name: "Pending" }).getAttribute("data-dn-color"),
  ).toBe("warning");
  expect(
    screen.getByLabelText("States").querySelectorAll(".dn-base-ui-skeleton")
      .length,
  ).toBeGreaterThan(0);
  expect(
    within(screen.getByLabelText("States")).getByText("No employees"),
  ).toBeTruthy();
  expect(
    within(screen.getByLabelText("States")).getByText(
      "Unable to load employees",
    ),
  ).toBeTruthy();
});

it.each(["empty-state", "error-state"])(
  "previews standalone %s with optional icons and actions",
  (id) => {
    window.location.hash = `#${id}`;
    render(<Gallery />);
    expect(screen.queryByText("Demo registration is missing.")).toBeNull();
    expect(
      within(screen.getByLabelText("Action")).getByRole("button"),
    ).toBeTruthy();
    expect(
      screen.getByLabelText("Icon").querySelector(".dn-base-ui-state-icon svg"),
    ).toBeTruthy();
    expect(
      screen.getByLabelText("Default").querySelector(".dn-base-ui-state-icon"),
    ).toBeNull();
  },
);

it("uses useful employee details in the DataTable gallery sample", () => {
  window.location.hash = "#data-table";
  render(<Gallery />);
  const table = within(screen.getByLabelText("Default")).getByRole("table");
  expect(
    within(table)
      .getAllByRole("columnheader")
      .map((header) => header.textContent),
  ).toEqual(["Name", "Department", "Location", "Apps", "Status"]);
  const ada = within(table)
    .getByRole("cell", { name: "Ada Lovelace" })
    .closest("tr")!;
  expect(within(ada).getByRole("cell", { name: "Engineering" })).toBeTruthy();
  expect(within(ada).getByRole("cell", { name: "London" })).toBeTruthy();
  const grace = within(table)
    .getByRole("cell", { name: "Grace Hopper" })
    .closest("tr")!;
  expect(within(grace).getByRole("cell", { name: "Platform" })).toBeTruthy();
  expect(within(grace).getByRole("cell", { name: "New York" })).toBeTruthy();
});

describe("draft theme picker visibility", () => {
  it.each([
    ["localhost", true],
    ["127.0.0.1", true],
    ["[::1]", true],
    ["densityui.com", false],
  ] as const)("filters the picker at %s", async (hostname, local) => {
    const user = userEvent.setup();
    render(<Gallery hostname={hostname} />);
    const theme = screen.getByRole("combobox", { name: "Theme" });
    expect(theme.textContent).toBe("Density Modern");
    await user.click(theme);
    await screen.findByRole("option", { name: "Density Modern light" });
    expect(screen.getByRole("option", { name: "Onyx" })).toBeTruthy();
    for (const name of [
      "[DRAFT] Studio light",
      "Nord light",
      "[DRAFT] Studio",
      "[DRAFT] Sculpted",
    ])
      expect(screen.queryByRole("option", { name }) !== null).toBe(local);
  });

  it("keeps an explicitly selected draft rendered and labeled when options become public-only", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Gallery hostname="localhost" />);
    const picker = screen.getByRole("combobox", { name: "Theme" });
    await user.click(picker);
    await user.click(
      await screen.findByRole("option", { name: "[DRAFT] Sculpted" }),
    );
    rerender(<Gallery hostname="densityui.com" />);
    expect(screen.getByRole("combobox", { name: "Theme" }).textContent).toBe(
      "[DRAFT] Sculpted",
    );
    expect(screen.getByLabelText("Component preview").dataset.dnTheme).toBe(
      "density-sculpted-dark",
    );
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
    expect(screen.getByLabelText("Component preview").dataset.dnTheme).toBe(
      "density-modern-light",
    );
  });
});
