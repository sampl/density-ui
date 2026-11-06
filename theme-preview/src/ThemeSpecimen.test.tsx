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
