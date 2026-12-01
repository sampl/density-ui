import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ThemeSpecimen } from "./ThemeSpecimen";

describe("Theme specimen DataTable", () => {
  it("places the sortable service table after Canvas in the right column", () => {
    render(<ThemeSpecimen />);
    const activity = screen.getByRole("region", { name: "Activity and map" });
    const canvas = within(activity).getByRole("region", {
      name: "Workspace map",
    });
    const table = within(activity).getByRole("table");
    expect(
      canvas.compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      within(table)
        .getByText("Billing worker")
        .closest("tr")
        ?.getAttribute("data-dn-color"),
    ).toBe("destructive");
    fireEvent.click(within(table).getByRole("button", { name: "Requests" }));
    expect(
      within(table)
        .getByRole("columnheader", { name: "Requests" })
        .getAttribute("aria-sort"),
    ).toBe("ascending");
  });

  it("retains local selection while sorting without changing project fields", () => {
    render(<ThemeSpecimen />);
    const table = within(screen.getByRole("table"));
    fireEvent.click(
      table.getByRole("checkbox", { name: "Select row gateway" }),
    );
    expect(
      table
        .getByRole("checkbox", { name: "Select all rows" })
        .getAttribute("aria-checked"),
    ).toBe("mixed");
    fireEvent.click(table.getByRole("button", { name: "Service" }));
    expect(
      table
        .getByRole("checkbox", { name: "Select row gateway" })
        .getAttribute("aria-checked"),
    ).toBe("true");
    expect(
      (
        screen.getByRole("textbox", {
          name: "Project name",
        }) as HTMLInputElement
      ).value,
    ).toBe("Northstar workspace");
  });
});

describe("Theme specimen surface effects", () => {
  it("places an inset well and transparent wrapper inside a raised surface", () => {
    render(<ThemeSpecimen />);
    const effects = screen.getByRole("region", { name: "Surface effects" });
    const raised = within(effects).getByRole("group", {
      name: "Raised surround",
    });
    const inset = within(raised).getByRole("group", { name: "Inset well" });
    const transparent = within(inset).getByRole("group", {
      name: "Transparent wrapper",
    });
    expect(raised.getAttribute("data-dn-depth")).toBe("1");
    expect(inset.getAttribute("data-dn-depth")).toBe("-2");
    expect(transparent.hasAttribute("data-dn-depth")).toBe(false);
    const flat = within(raised).getByRole("group", {
      name: "Flat nested theme",
    });
    expect(flat.getAttribute("data-dn-theme")).toBe("density-modern-dark");
    expect(flat.getAttribute("data-dn-depth")).toBe("0");
  });

  it("keeps selected and field feedback interactive without changing disabled controls", () => {
    render(<ThemeSpecimen />);
    const effects = within(
      screen.getByRole("region", { name: "Surface effects" }),
    );
    const toggle = effects.getByRole("button", { name: "Toggle preview" });
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    const field = effects.getByRole<HTMLInputElement>("textbox", {
      name: "Order price",
    });
    fireEvent.change(field, { target: { value: "6022.00" } });
    expect(field.value).toBe("6022.00");
    expect(effects.getByText("USD")).toBeTruthy();
    expect(
      effects
        .getByRole("button", { name: "Disabled action" })
        .hasAttribute("disabled"),
    ).toBe(true);
  });
});
