import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { Skeleton } from "density-ui/react";
import { Gallery } from "./Gallery";
import { alphabetizedBuiltComponents, builtComponents } from "./componentIndex";
import { registeredComponentIds } from "./componentPreviewRegistry";
import {
  finitePreviewPropsByComponent,
  getComponentPreviewVariantRows,
} from "./componentPreviewVariants";
import getComponentDefaultProps from "./componentDefaultProps";

describe("Gallery", () => {
  beforeEach(() => {
    window.location.hash = "";
    delete document.body.dataset.dnColorMode;
  });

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

  it("renders Alert color values only from generated component metadata", () => {
    const alertRows = getComponentPreviewVariantRows("alert");

    expect(alertRows.filter((row) => row.label === "color")).toHaveLength(1);
    expect(alertRows.some((row) => row.label === "Colors")).toBe(false);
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
    ["list-item", ".dn-base-ui-list-item", ".dn-base-ui-list-item-start"],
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
    for (const componentId of ["panel", "view", "window"]) {
      window.location.hash = `#${componentId}`;
      const { unmount } = render(<Gallery />);

      expect(
        document.querySelectorAll(".dn-base-ui-skeleton").length,
      ).toBeGreaterThan(0);
      expect(screen.queryByText("Representative content")).toBeNull();
      unmount();
    }

    const dialogProps = getComponentDefaultProps("dialog");
    expect((dialogProps.children as { type: unknown }).type).toBe(Skeleton);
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

  it("pairs every Button color with every emphasis in the gallery", () => {
    const buttonRows = getComponentPreviewVariantRows("button");
    const colorRow = buttonRows.find((row) => row.label === "color");

    expect(colorRow?.values).toHaveLength(18);
    expect(colorRow?.values).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          props: { color: "destructive", emphasis: "primary" },
        }),
        expect.objectContaining({
          props: { color: "success", emphasis: "ghost-tertiary" },
        }),
      ]),
    );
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

  it("uses complete fixtures for Pagination, Combobox, Fade, and Avatar", () => {
    expect(getComponentDefaultProps("pagination")).toMatchObject({
      page: 2,
      totalPages: 5,
    });
    expect(getComponentDefaultProps("combobox")).toMatchObject({
      value: { label: "First", value: "first" },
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
    expect(document.querySelectorAll(".dn-base-ui-avatar")).toHaveLength(9);
    avatarGallery.unmount();

    window.location.hash = "#fade";
    const { container } = render(<Gallery />);
    const fadeHost = container.querySelector(".dn-base-ui-fade")
      ?.parentElement as HTMLElement;

    expect(fadeHost.style.position).toBe("relative");
    expect(fadeHost.style.minHeight).toBe("8rem");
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

  it("uses a numeric NumberAnimation fixture", () => {
    window.location.hash = "#number-animation";
    render(<Gallery />);

    expect(getComponentDefaultProps("number-animation")).toMatchObject({
      value: 100,
    });
    expect(screen.getAllByText("100").length).toBeGreaterThan(0);
    expect(screen.queryByText("NaN")).toBeNull();
  });

  it("uses a text fixture for TextAnimation", () => {
    window.location.hash = "#text-animation";
    render(<Gallery />);

    expect(getComponentDefaultProps("text-animation")).toMatchObject({
      text: "First, second, third",
    });
    expect(screen.getAllByText("First, second, third").length).toBeGreaterThan(
      0,
    );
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

  it("opens and filters the controlled Command gallery demo", async () => {
    window.location.hash = "#command";
    render(<Gallery />);

    fireEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(
      await screen.findByRole("dialog", { name: "Command palette" }),
    ).toBeTruthy();

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "settings" },
    });
    await waitFor(() =>
      expect(screen.getByRole("option", { name: "Settings" })).toBeTruthy(),
    );
    expect(screen.queryByRole("option", { name: "Open project" })).toBeNull();
  });

  it("opens the component command from search or Cmd/Ctrl+K and navigates from it", async () => {
    render(<Gallery />);
    fireEvent.click(
      screen.getByRole("button", { name: "Jump to a component" }),
    );
    const input = await screen.findByPlaceholderText("Jump to a component…");
    fireEvent.change(input, { target: { value: "Avatar" } });
    fireEvent.click(screen.getAllByText("Avatar").at(-1)!);
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { level: 1, name: "Avatar" }),
      ).toBeTruthy(),
    );

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(
      await screen.findByPlaceholderText("Jump to a component…"),
    ).toBeTruthy();
  });

  it("uses base UI shell components and changes the document color mode", () => {
    const { container, unmount } = render(<Gallery />);
    const sidebar = screen.getByLabelText("Components");
    const preview = screen.getByLabelText("Component preview");
    expect(sidebar.getAttribute("data-dn-depth")).toBe("2");
    expect(sidebar.style.flex).toBe("");
    expect(sidebar.style.width).toBe("fit-content");
    expect(sidebar.style.height).toBe("100vh");
    expect(sidebar.style.position).toBe("sticky");
    expect(preview.getAttribute("data-dn-depth")).toBe("1");
    expect(screen.getByRole("switch", { name: "Dark mode" })).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Jump to a component" }),
    ).toBeTruthy();
    expect(screen.queryByText("Components")).toBeNull();
    expect(screen.getByRole("link", { name: "Accordion" }).className).toContain(
      "dn-base-ui-list-item",
    );
    expect(document.body.dataset.dnColorMode).toBe("dark");
    fireEvent.click(screen.getByRole("switch", { name: "Dark mode" }));
    expect(document.body.dataset.dnColorMode).toBe("light");
    unmount();
    expect(document.body.dataset.dnColorMode).toBeUndefined();
    expect(container.querySelector(".gallery-sidebar")).toBeNull();
  });
});
