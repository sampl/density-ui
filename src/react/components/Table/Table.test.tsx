import { describe, expect, expectTypeOf, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import {
  Button,
  setDensityDebugMode,
  Table,
  type TableProps,
} from "../../index";

const columns = [
  { key: "name", header: "Name" },
  { key: "role", header: "Role" },
];
const rows = [
  { name: "Ada Lovelace", role: "Engineer" },
  { name: "Grace Hopper", role: "Engineer" },
];

describe("Table", () => {
  it("excludes fully rounded corners from its radius options", () => {
    expectTypeOf<TableProps["radius"]>().toEqualTypeOf<
      | "none"
      | "2xs"
      | "xs"
      | "sm"
      | "md"
      | "lg"
      | "xl"
      | "2xl"
      | "3xl"
      | undefined
    >();
  });

  it("preserves explicit radius overrides with or without a border", () => {
    const { rerender } = render(
      <Table columns={columns} rows={rows} border="border" radius="none" />,
    );
    const wrapper = screen
      .getByRole("table")
      .closest(".dn-base-ui-table-wrapper")!;
    expect(wrapper.getAttribute("data-dn-radius")).toBe("none");

    rerender(<Table columns={columns} rows={rows} radius="lg" />);
    expect(wrapper.getAttribute("data-dn-radius")).toBe("lg");
  });

  it.each(["none", "lg"] as const)(
    "applies the requested %s corner radius to its scroll wrapper",
    (radius) => {
      render(<Table columns={columns} rows={rows} radius={radius} />);

      const wrapper = screen
        .getByRole("table")
        .closest(".dn-base-ui-table-wrapper");
      expect(wrapper?.getAttribute("data-dn-radius")).toBe(radius);
      expect(wrapper?.querySelector(".dn-base-ui-scroll-area")).toBeTruthy();
    },
  );

  it("colors table text and existing rules and outlines in debug mode", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Table/Table.css",
      "utf8",
    );
    document.head.append(style);

    try {
      const { rerender } = render(
        <Table columns={columns} rows={rows} border="border" dividers />,
      );
      const table = screen.getByRole("table");
      const wrapper = table.closest(".dn-base-ui-table-wrapper")!;
      const [header, , divider] = screen.getAllByRole("row");
      const color = "var(--dn-color-debug)";
      const ruleColors = () => [
        getComputedStyle(header).borderBottomColor,
        getComputedStyle(divider).borderTopColor,
        getComputedStyle(wrapper).outlineColor,
      ];
      const normal = ruleColors();

      setDensityDebugMode(true);
      expect(ruleColors()).toEqual([color, color, color]);
      expect(getComputedStyle(screen.getByText("Name")).color).toBe(color);
      expect(getComputedStyle(screen.getByText("Ada Lovelace")).color).toBe(
        color,
      );

      setDensityDebugMode(false);
      expect(ruleColors()).toEqual(normal);

      rerender(<Table columns={columns} rows={rows} />);
      const withoutOptionalRules = ruleColors();
      setDensityDebugMode(true);
      expect(ruleColors()).toEqual([color, ...withoutOptionalRules.slice(1)]);
    } finally {
      setDensityDebugMode(false);
      style.remove();
    }
  });

  it("renders columns and rows in order", () => {
    render(<Table columns={columns} rows={rows} />);

    const columnHeaders = screen.getAllByRole("columnheader");
    expect(
      screen.getByRole("table").classList.contains("dn-base-ui-table"),
    ).toBe(true);
    expect(columnHeaders.map((header) => header.textContent)).toEqual([
      "Name",
      "Role",
    ]);

    const dataRows = screen.getAllByRole("row").slice(1);
    expect(dataRows.map((row) => row.textContent)).toEqual([
      "Ada LovelaceEngineer",
      "Grace HopperEngineer",
    ]);
  });

  it("aligns column headers, row headers, and data cells to the top", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Table/Table.css",
      "utf8",
    );
    document.head.append(style);

    try {
      render(
        <Table
          columns={[{ ...columns[0], rowHeader: true }, columns[1]]}
          rows={rows.slice(0, 1)}
        />,
      );

      for (const role of ["columnheader", "rowheader", "cell"]) {
        for (const cell of screen.getAllByRole(role)) {
          expect(getComputedStyle(cell).verticalAlign).toBe("top");
        }
      }
    } finally {
      style.remove();
    }
  });

  it.each(["top", "middle", "bottom"] as const)(
    "aligns its own headers and cells to %s without affecting a nested table",
    (verticalAlign) => {
      const style = document.createElement("style");
      style.textContent = readFileSync(
        "src/react/components/Table/Table.css",
        "utf8",
      );
      document.head.append(style);
      try {
        render(
          <Table
            aria-label="Outer"
            verticalAlign={verticalAlign}
            columns={[
              { key: "name", header: "Name", rowHeader: true },
              columns[1],
            ]}
            rows={[
              {
                name: "Ada",
                role: (
                  <Table
                    aria-label="Nested"
                    columns={columns}
                    rows={rows.slice(0, 1)}
                  />
                ),
              },
            ]}
          />,
        );
        const outer = screen.getByRole("table", { name: "Outer" });
        const inner = screen.getByRole("table", { name: "Nested" });
        for (const cell of outer.querySelectorAll(
          ":scope > thead > tr > th, :scope > tbody > tr > th, :scope > tbody > tr > td",
        )) {
          expect(getComputedStyle(cell).verticalAlign).toBe(verticalAlign);
        }
        for (const cell of inner.querySelectorAll("th, td")) {
          expect(getComputedStyle(cell).verticalAlign).toBe("top");
        }
      } finally {
        style.remove();
      }
    },
  );

  it("applies accessible names to the native table", () => {
    const { rerender } = render(
      <Table aria-label="Staff" columns={columns} rows={rows} />,
    );
    const table = screen.getByRole("table", { name: "Staff" });
    expect(table.tagName).toBe("TABLE");

    rerender(
      <>
        <h2 id="staff-heading">Engineering team</h2>
        <Table aria-labelledby="staff-heading" columns={columns} rows={rows} />
      </>,
    );
    expect(
      screen.getByRole("table", { name: "Engineering team" }).tagName,
    ).toBe("TABLE");
  });

  it("renders a row header with the cell's options", () => {
    render(
      <Table
        columns={[{ ...columns[0], rowHeader: true }, columns[1]]}
        rows={[
          {
            name: {
              content: "Ada Lovelace",
              color: "warning",
              padding: "none",
            },
            role: "Engineer",
          },
        ]}
      />,
    );

    const header = screen.getByRole("rowheader", { name: "Ada Lovelace" });
    expect(header.tagName).toBe("TH");
    expect(header.getAttribute("scope")).toBe("row");
    expect(header.getAttribute("data-dn-color")).toBe("warning");
    expect(header.getAttribute("data-dn-padding")).toBe("none");
    expect(
      screen.getByRole("columnheader", { name: "Name" }).getAttribute("scope"),
    ).toBe("col");
    expect(
      within(header.closest("tr")!).getByRole("cell", { name: "Engineer" }),
    ).toBeTruthy();
  });

  it("activates rows independently from nested controls and reports pointer hover", () => {
    const onRowClick = vi.fn();
    const onRowHover = vi.fn();
    const inspect = vi.fn();
    const projectRows = [
      { ...rows[0], role: <button onClick={inspect}>Inspect</button> },
      rows[1],
    ];
    render(
      <Table
        columns={columns}
        rows={projectRows}
        isRowActive={(_, index) => index === 0}
        getRowColor={(_, index) => (index === 0 ? "warning" : undefined)}
        onRowClick={onRowClick}
        onRowHover={onRowHover}
      />,
    );
    const adaName = screen.getByRole("cell", { name: "Ada Lovelace" });
    const ada = adaName.closest("tr")!;
    const button = screen.getByRole("button", { name: "Inspect" });
    expect(ada.tabIndex).toBe(0);
    expect(ada.getAttribute("aria-current")).toBe("true");
    expect(ada.getAttribute("data-dn-color")).toBe("warning");

    ada.focus();
    expect(onRowHover).not.toHaveBeenCalled();
    fireEvent.mouseEnter(ada);
    fireEvent.mouseLeave(ada);
    expect(onRowHover.mock.calls).toEqual([[projectRows[0]], [undefined]]);

    fireEvent.click(button);
    fireEvent.keyDown(button, { key: "Enter" });
    expect(inspect).toHaveBeenCalledOnce();
    expect(onRowClick).not.toHaveBeenCalled();

    fireEvent.click(adaName);
    fireEvent.keyDown(ada, { key: "Enter" });
    fireEvent.keyDown(ada, { key: " " });
    expect(onRowClick.mock.calls).toEqual([
      [projectRows[0]],
      [projectRows[0]],
      [projectRows[0]],
    ]);
  });

  it("marks the current row and keeps its fill distinct from zebra stripes", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Table/Table.css",
      "utf8",
    );
    document.head.append(style);

    try {
      const { rerender } = render(
        <Table
          columns={columns}
          rows={rows}
          isRowActive={(row, index) =>
            index === 1 && row.name === "Grace Hopper"
          }
          zebra
        />,
      );
      const grace = screen.getByRole("row", { name: "Grace Hopper Engineer" });
      expect(grace.getAttribute("aria-current")).toBe("true");
      expect(grace.hasAttribute("aria-selected")).toBe(false);
      expect(getComputedStyle(grace).background).toBe(
        "var(--dn-color-surface-selected-translucent)",
      );

      rerender(
        <Table
          columns={columns}
          rows={rows}
          getRowColor={() => "warning"}
          isRowActive={(_, index) => index === 1}
          zebra
        />,
      );
      expect(grace.getAttribute("aria-current")).toBe("true");
      expect(getComputedStyle(grace).background).toBe(
        "var(--dn-color-current-background)",
      );

      rerender(<Table columns={columns} rows={rows} zebra />);
      expect(grace.hasAttribute("aria-current")).toBe(false);
      expect(getComputedStyle(grace).background).toBe(
        "var(--dn-color-depth-adjacent)",
      );
    } finally {
      style.remove();
    }
  });

  it("omits data-dn-size when unset and forwards it when set", () => {
    const { rerender } = render(<Table columns={columns} rows={rows} />);
    expect(screen.getByRole("table").hasAttribute("data-dn-size")).toBe(false);

    rerender(<Table columns={columns} rows={rows} size="lg" />);
    expect(screen.getByRole("table").getAttribute("data-dn-size")).toBe("lg");
  });

  it("omits emphasis when unset", () => {
    render(<Table columns={columns} rows={rows} size="lg" />);

    expect(screen.getByRole("table").hasAttribute("data-dn-emphasis")).toBe(
      false,
    );
  });

  it("supports the three shared emphasis tiers", () => {
    expectTypeOf<TableProps["emphasis"]>().toEqualTypeOf<
      "primary" | "secondary" | "tertiary" | undefined
    >();
  });

  it.each(["primary", "secondary", "tertiary"] as const)(
    "sets %s emphasis on the native table",
    (emphasis) => {
      render(<Table columns={columns} rows={rows} emphasis={emphasis} />);

      const table = screen.getByRole("table");
      expect(table.getAttribute("data-dn-emphasis")).toBe(emphasis);
      expect(table.hasAttribute("emphasis")).toBe(false);
      expect(
        table
          .closest(".dn-base-ui-table-wrapper")
          ?.hasAttribute("data-dn-emphasis"),
      ).toBe(false);
    },
  );

  it("defaults its own wrapper and body cells to normal padding", () => {
    render(<Table columns={columns} rows={rows} />);
    const table = screen.getByRole("table");
    expect(
      table
        .closest(".dn-base-ui-table-wrapper")
        ?.getAttribute("data-dn-padding"),
    ).toBe("md");
    for (const cell of screen.getAllByRole("cell")) {
      expect(cell.getAttribute("data-dn-padding")).toBe("md");
    }
  });

  it.each(["none", "sm", "md", "lg"] as const)(
    "applies %s padding for wrapper and cells",
    (padding) => {
      render(
        <Table
          columns={columns}
          rows={rows}
          padding={padding}
          size="lg"
          border="border"
        />,
      );
      const wrapper = screen
        .getByRole("table")
        .closest(".dn-base-ui-table-wrapper");
      expect(wrapper?.getAttribute("data-dn-padding")).toBe(padding);
      expect(wrapper?.getAttribute("data-dn-size")).toBe("lg");
      expect(
        screen
          .getAllByRole("cell", { name: "Engineer" })[0]
          .getAttribute("data-dn-padding"),
      ).toBe(padding);
    },
  );

  it.each(["none", "lg"] as const)(
    "keeps nested controls at their own default with %s table padding",
    (padding) => {
      render(
        <Table
          columns={columns}
          padding={padding}
          rows={[{ name: <Button>Inspect</Button>, role: "Engineer" }]}
        />,
      );
      expect(
        screen
          .getByRole("cell", { name: "Inspect" })
          .getAttribute("data-dn-padding"),
      ).toBe(padding);
      expect(
        screen
          .getByRole("button", { name: "Inspect" })
          .getAttribute("data-dn-padding"),
      ).toBe("md");
    },
  );

  it("limits padding to the shared four-value scale", () => {
    expectTypeOf<TableProps["padding"]>().toEqualTypeOf<
      "none" | "sm" | "md" | "lg" | undefined
    >();
  });

  it("allows individual cells to override the table padding", () => {
    render(
      <Table
        columns={columns}
        padding="lg"
        rows={[
          {
            name: { content: "Ada Lovelace", padding: "none" },
            role: { content: "Engineer", padding: "md" },
          },
        ]}
      />,
    );
    expect(
      screen
        .getByRole("cell", { name: "Ada Lovelace" })
        .getAttribute("data-dn-padding"),
    ).toBe("none");
    expect(
      screen
        .getByRole("cell", { name: "Engineer" })
        .getAttribute("data-dn-padding"),
    ).toBe("md");
  });

  it("keeps React element cells distinct from cell descriptors", () => {
    render(
      <Table
        columns={columns}
        rows={[{ name: <strong>Ada Lovelace</strong>, role: "Engineer" }]}
      />,
    );

    expect(screen.getByText("Ada Lovelace").tagName).toBe("STRONG");
  });

  it("defaults dividers, zebra, hover, and border off, and toggles them on", () => {
    const { rerender } = render(<Table columns={columns} rows={rows} />);
    const table = screen.getByRole("table");
    const wrapper = table.closest(".dn-base-ui-table-wrapper") as HTMLElement;

    expect(table.hasAttribute("data-dn-dividers")).toBe(false);
    expect(table.hasAttribute("data-dn-zebra")).toBe(false);
    expect(table.hasAttribute("data-dn-row-hover")).toBe(false);
    expect(table.hasAttribute("data-dn-depth")).toBe(false);
    expect(wrapper.getAttribute("data-dn-border")).toBe("none");
    expect(wrapper.getAttribute("data-dn-radius")).toBe("none");

    rerender(
      <Table
        columns={columns}
        rows={rows}
        dividers
        zebra
        hover
        border="border"
      />,
    );
    const toggledTable = screen.getByRole("table");
    const toggledWrapper = toggledTable.closest(
      ".dn-base-ui-table-wrapper",
    ) as HTMLElement;

    expect(toggledTable.getAttribute("data-dn-dividers")).toBe("");
    expect(toggledTable.getAttribute("data-dn-zebra")).toBe("");
    expect(toggledTable.getAttribute("data-dn-row-hover")).toBe("");
    expect(toggledWrapper.getAttribute("data-dn-border")).toBe("border");
    expect(toggledWrapper.getAttribute("data-dn-radius")).toBe("sm");
  });

  it("uses the containing surface's adjacent depth for zebra rows", () => {
    const tableStyles = readFileSync(
      "./src/react/components/Table/Table.css",
      "utf8",
    );

    expect(tableStyles).toMatch(
      /\.dn-base-ui-table\[data-dn-zebra\] tbody tr:nth-child\(even\)\s*\{\s*background: var\(--dn-color-depth-adjacent\);\s*\}/s,
    );
  });

  it("uses shared padding lengths for wrapper and cells", () => {
    const tableStyles = readFileSync(
      "./src/react/components/Table/Table.css",
      "utf8",
    );

    expect(tableStyles).toMatch(
      /\.dn-base-ui-table-wrapper\s*\{[^}]*padding:\s*calc\(\s*var\(--dn-padding-4\) \* var\(--dn-padding-scale\)\s*\);/s,
    );
    expect(tableStyles).toMatch(
      /\.dn-base-ui-table :is\(th, td\)\s*\{[^}]*padding:\s*calc\(\s*var\(--dn-padding-2\) \* var\(--dn-padding-scale\)/s,
    );
  });

  it("removes only outer inset when borderless without resetting the cell scale", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Table/Table.css",
      "utf8",
    );
    document.head.append(style);
    try {
      const { rerender } = render(
        <Table columns={columns} rows={rows} padding="lg" />,
      );
      const wrapper = screen
        .getByRole("table")
        .closest<HTMLElement>(".dn-base-ui-table-wrapper")!;
      expect(getComputedStyle(wrapper).padding).toBe("0px");
      expect(wrapper.getAttribute("data-dn-padding")).toBe("lg");
      expect(wrapper.style.getPropertyValue("--dn-padding-scale")).toBe("");
      rerender(
        <Table columns={columns} rows={rows} padding="lg" border="border" />,
      );
      expect(getComputedStyle(wrapper).padding).not.toBe("0px");
    } finally {
      style.remove();
    }
  });

  it("uses a single two-axis viewport for native headers and body rows", () => {
    render(<Table columns={columns} rows={rows} style={{ maxHeight: 96 }} />);

    const table = screen.getByRole("table") as HTMLTableElement;
    const viewport = table.closest(".dn-base-ui-scroll-area-viewport");
    expect(viewport?.closest(".dn-base-ui-scroll-area-both")).toBeTruthy();
    expect(table.tHead?.closest(".dn-base-ui-scroll-area-viewport")).toBe(
      viewport,
    );
    expect(table.tBodies[0].closest(".dn-base-ui-scroll-area-viewport")).toBe(
      viewport,
    );
    expect(
      table.closest<HTMLElement>(".dn-base-ui-table-wrapper")?.style.maxHeight,
    ).toBe("96px");
  });

  it("uses the surrounding scroll container when scroll is false", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Table/Table.css",
      "utf8",
    );
    document.head.append(style);

    try {
      const { rerender } = render(
        <div data-testid="surrounding-scroll" style={{ overflow: "auto" }}>
          <Table columns={columns} rows={rows} scroll={false} />
        </div>,
      );
      const table = screen.getByRole<HTMLTableElement>("table");
      const wrapper = table.parentElement!;

      expect(wrapper.classList.contains("dn-base-ui-table-wrapper")).toBe(true);
      expect(wrapper.parentElement).toBe(
        screen.getByTestId("surrounding-scroll"),
      );
      expect(getComputedStyle(wrapper).overflow).not.toBe("hidden");
      expect(getComputedStyle(table.tHead!).position).not.toBe("sticky");

      rerender(
        <div data-testid="surrounding-scroll" style={{ overflow: "auto" }}>
          <Table columns={columns} rows={rows} />
        </div>,
      );
      const scrollableTable = screen.getByRole<HTMLTableElement>("table");
      expect(
        scrollableTable.closest(".dn-base-ui-scroll-area-viewport"),
      ).toBeTruthy();
      expect(getComputedStyle(wrapper).overflow).toBe("hidden");
      expect(getComputedStyle(scrollableTable.tHead!).position).toBe("sticky");
    } finally {
      style.remove();
    }
  });

  it("passes scrollbarVisibility through to ScrollArea", () => {
    render(
      <Table columns={columns} rows={rows} scrollbarVisibility="always" />,
    );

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
});

it("exposes row and explicit cell semantic colors", () => {
  render(
    <Table
      columns={columns}
      rows={[{ name: { content: "Ada", color: "success" }, role: "Engineer" }]}
      getRowColor={() => "destructive"}
    />,
  );
  expect(
    screen.getByRole("cell", { name: "Ada" }).getAttribute("data-dn-color"),
  ).toBe("success");
  expect(
    screen
      .getByRole("cell", { name: "Engineer" })
      .closest("tr")
      ?.getAttribute("data-dn-color"),
  ).toBe("destructive");
});
