import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { Gallery } from "./Gallery";
import { alphabetizedBuiltComponents, builtComponents } from "./componentIndex";
import { getVariantRows, registeredComponentIds } from "./demos";
import { documentedPropsByComponent } from "./documentedProps";

describe("Gallery", () => {
  beforeEach(() => {
    window.location.hash = "";
    delete document.body.dataset.dnColorMode;
  });

  it("covers every built indexed component and lists them alphabetically", () => {
    expect(registeredComponentIds.sort()).toEqual(
      builtComponents.map((component) => component.id).sort(),
    );
    expect(Object.keys(documentedPropsByComponent).sort()).toEqual(
      builtComponents.map((component) => component.id).sort(),
    );
    builtComponents.forEach((component) => {
      const renderedPropNames = getVariantRows(component.id).map((row) =>
        row.label.toLocaleLowerCase(),
      );
      documentedPropsByComponent[component.id]
        .filter((prop) => prop.values.length > 0)
        .forEach((prop) =>
          expect(renderedPropNames).toContain(prop.name.toLocaleLowerCase()),
        );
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

  it("separates each subsequent prop group", () => {
    window.location.hash = "#button";
    const { container } = render(<Gallery />);
    const rows = [...container.querySelectorAll("[data-gallery-variant]")];

    expect(rows).toHaveLength(getVariantRows("button").length);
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
