import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Table } from "./index";

const tableStyles = readFileSync("./src/Table.css", "utf8");
const tablePresentationStyles = readFileSync(
  "../density-css/src/presentation-table.css",
  "utf8",
);

const columns = [
  { key: "name", header: "Name" },
  { key: "role", header: "Role" },
];
const rows = [
  { name: "Ada Lovelace", role: "Engineer" },
  { name: "Grace Hopper", role: "Engineer" },
];

describe("Table", () => {
  it("renders columns and rows in order", () => {
    render(<Table columns={columns} rows={rows} />);

    const table = screen.getByRole("table");
    const columnHeaders = screen.getAllByRole("columnheader");
    expect(columnHeaders.map((header) => header.textContent)).toEqual([
      "Name",
      "Role",
    ]);

    const dataRows = screen.getAllByRole("row").slice(1);
    expect(dataRows.map((row) => row.textContent)).toEqual([
      "Ada LovelaceEngineer",
      "Grace HopperEngineer",
    ]);
    expect(table.getAttribute("data-dn-presentation")).toBe("table");
  });

  it("omits data-dn-size when unset and forwards it when set", () => {
    const { rerender } = render(<Table columns={columns} rows={rows} />);
    expect(screen.getByRole("table").hasAttribute("data-dn-size")).toBe(
      false,
    );

    rerender(<Table columns={columns} rows={rows} size="lg" />);
    expect(screen.getByRole("table").getAttribute("data-dn-size")).toBe("lg");
  });

  it("never renders data-dn-emphasis", () => {
    render(<Table columns={columns} rows={rows} size="lg" />);

    expect(screen.getByRole("table").hasAttribute("data-dn-emphasis")).toBe(
      false,
    );
  });

  it("defaults dividers, zebra, hover, and border off, and toggles them on", () => {
    const { rerender } = render(<Table columns={columns} rows={rows} />);
    const table = screen.getByRole("table");
    const wrapper = table.closest(
      ".dn-base-ui-table-wrapper",
    ) as HTMLElement;

    expect(table.hasAttribute("data-dn-dividers")).toBe(false);
    expect(table.hasAttribute("data-dn-zebra")).toBe(false);
    expect(table.hasAttribute("data-dn-row-hover")).toBe(false);
    expect(wrapper.hasAttribute("data-dn-border")).toBe(false);

    rerender(
      <Table columns={columns} rows={rows} dividers zebra hover border />,
    );
    const toggledTable = screen.getByRole("table");
    const toggledWrapper = toggledTable.closest(
      ".dn-base-ui-table-wrapper",
    ) as HTMLElement;

    expect(toggledTable.getAttribute("data-dn-dividers")).toBe("");
    expect(toggledTable.getAttribute("data-dn-zebra")).toBe("");
    expect(toggledTable.getAttribute("data-dn-row-hover")).toBe("");
    expect(toggledWrapper.getAttribute("data-dn-border")).toBe("");
  });

  it("always wraps the table in a horizontal ScrollArea", () => {
    render(<Table columns={columns} rows={rows} />);

    expect(
      screen.getByRole("table").closest(".dn-base-ui-scroll-area-horizontal"),
    ).not.toBeNull();
  });

  it("passes scrollbarVisibility through to ScrollArea", () => {
    render(<Table columns={columns} rows={rows} scrollbarVisibility="always" />);

    expect(
      screen
        .getByRole("table")
        .closest(".dn-base-ui-scroll-area-scrollbar-always"),
    ).not.toBeNull();
  });

  it("applies className to the wrapper, not the table", () => {
    render(
      <Table columns={columns} rows={rows} className="custom-table-class" />,
    );

    const table = screen.getByRole("table");
    expect(table.classList.contains("custom-table-class")).toBe(false);
    expect(
      table
        .closest(".dn-base-ui-table-wrapper")
        ?.classList.contains("custom-table-class"),
    ).toBe(true);
  });

  it("draws the wrapper border rule from Table.css", () => {
    expect(tableStyles).toMatch(
      /\.dn-base-ui-table-wrapper\[data-dn-border\]\s*\{[^}]*outline:\s*1px solid var\(--dn-color-border\);/s,
    );
  });

  it("rounds and clips the wrapper regardless of the border prop", () => {
    expect(tableStyles).toMatch(
      /\.dn-base-ui-table-wrapper\s*\{[^}]*width:\s*100%;[^}]*overflow:\s*hidden;[^}]*border-radius:\s*var\(--dn-radius-control\);/s,
    );
  });

  it("draws a header-row bottom border regardless of the border or dividers props", () => {
    expect(tablePresentationStyles).toMatch(
      /\[data-dn-presentation="table"\] thead tr\)\s*\{[^}]*border-bottom:\s*1px solid var\(--dn-color-border\);/s,
    );
  });

  it("gates dividers, zebra, and row-hover behind their attributes in density-css", () => {
    expect(tablePresentationStyles).toMatch(
      /\[data-dn-presentation="table"\]\[data-dn-dividers\] tr \+ tr\)[^}]*\{[^}]*border-top:\s*1px solid var\(--dn-color-border\);/s,
    );
    expect(tablePresentationStyles).toMatch(
      /\[data-dn-presentation="table"\]\[data-dn-zebra\] tbody tr:nth-child\(even\)\)[^}]*\{[^}]*background:\s*var\(--dn-color-surface-active\);/s,
    );
    expect(tablePresentationStyles).toMatch(
      /\[data-dn-presentation="table"\]\[data-dn-row-hover\] tbody tr:hover\)[^}]*\{[^}]*background:\s*var\(--dn-color-surface-hover\);/s,
    );
    expect(tablePresentationStyles).toMatch(
      /\[data-dn-presentation="table"\] th\)\s*\{[^}]*color:\s*var\(--dn-color-text-secondary\);[^}]*font-size:\s*var\(--dn-size-step-down-font\);[^}]*line-height:\s*var\(--dn-size-step-down-line\);/s,
    );
    expect(tablePresentationStyles).toMatch(
      /\[data-dn-presentation="table"\] td\)\s*\{[^}]*font-size:\s*var\(--dn-size-current-font\);[^}]*line-height:\s*var\(--dn-size-current-line\);/s,
    );
  });
});
