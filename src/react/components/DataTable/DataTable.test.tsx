import * as React from "react";
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DataTable } from "./DataTable";
import { ScrollArea } from "../ScrollArea/ScrollArea";
import { Table } from "../Table/Table";

const rows = [
  { id: "a", name: "Ada", count: 20 },
  { id: "b", name: "Grace", count: 3 },
  { id: "c", name: "Linus", count: 11 },
];
const columns = [
  {
    id: "name",
    header: "Name",
    accessor: (row: (typeof rows)[number]) => row.name,
  },
  {
    id: "count",
    header: "Count",
    accessor: (row: (typeof rows)[number]) => row.count,
    cell: (row: (typeof rows)[number]) => <strong>{row.count} apps</strong>,
  },
];
const getRowId = (row: (typeof rows)[number]) => row.id;

type NestedRow = { id: string; name: string; children?: NestedRow[] };
const nestedRows: NestedRow[] = [
  {
    id: "projects",
    name: "Projects",
    children: [
      { id: "z", name: "Zulu" },
      {
        id: "archive",
        name: "Archive",
        children: [{ id: "notes", name: "Notes" }],
      },
    ],
  },
  { id: "brief", name: "Brief" },
];
const nestedColumns = [
  { id: "name", header: "Name", accessor: (row: NestedRow) => row.name },
];
const nestedId = (row: NestedRow) => row.id;
const children = (row: NestedRow) => row.children;

function NestedTable({
  onOpen = () => {},
}: {
  onOpen?: (row: NestedRow) => void;
}) {
  const [expandedRowIds, onExpandedRowIdsChange] = React.useState<string[]>([]);
  const [selectedRowIds, onSelectedRowIdsChange] = React.useState<string[]>([]);
  return (
    <DataTable
      aria-label="Files"
      rows={nestedRows}
      columns={nestedColumns}
      getRowId={nestedId}
      getSubRows={children}
      expandedRowIds={expandedRowIds}
      onExpandedRowIdsChange={onExpandedRowIdsChange}
      selectedRowIds={selectedRowIds}
      onSelectedRowIdsChange={onSelectedRowIdsChange}
      onRowClick={onOpen}
      pagination="never"
    />
  );
}

it("expands nested rows with keyboard controls and preserves descendant state", async () => {
  const user = userEvent.setup();
  const open = vi.fn();
  render(<NestedTable onOpen={open} />);
  expect(screen.getByRole("table", { name: "Files" })).toBeTruthy();
  expect(screen.queryByText("Archive")).toBeNull();
  const expand = screen.getByRole("button", { name: "Expand row projects" });
  expand.focus();
  await user.keyboard("{Enter}");
  expect(open).not.toHaveBeenCalled();
  expect(
    screen
      .getByRole("button", { name: "Collapse row projects" })
      .getAttribute("aria-expanded"),
  ).toBe("true");
  fireEvent.click(screen.getByRole("button", { name: "Expand row archive" }));
  fireEvent.click(screen.getByRole("checkbox", { name: "Select row notes" }));
  fireEvent.click(
    screen.getByRole("button", { name: "Collapse row projects" }),
  );
  expect(screen.queryByText("Notes")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Expand row projects" }));
  expect(
    screen
      .getByRole("checkbox", { name: "Select row notes" })
      .getAttribute("aria-checked"),
  ).toBe("true");
  expect(
    screen
      .getByRole("checkbox", { name: "Select row projects" })
      .getAttribute("aria-checked"),
  ).toBe("false");
  expect(screen.queryByRole("button", { name: "Expand row notes" })).toBeNull();
});

it("sorts siblings within their parents and selects collapsed descendants", () => {
  render(<NestedTable />);
  fireEvent.click(screen.getByRole("checkbox", { name: "Select all rows" }));
  fireEvent.click(screen.getByRole("button", { name: "Expand row projects" }));
  fireEvent.click(screen.getByRole("button", { name: "Expand row archive" }));
  expect(
    screen
      .getByRole("checkbox", { name: "Select row notes" })
      .getAttribute("aria-checked"),
  ).toBe("true");
  fireEvent.click(screen.getByRole("button", { name: "Name" }));
  expect(
    screen
      .getAllByRole("row")
      .slice(1)
      .map((row) => row.textContent),
  ).toEqual(["Brief", "Projects", "Archive", "Notes", "Zulu"]);
  fireEvent.click(screen.getByRole("checkbox", { name: "Select all rows" }));
  expect(
    screen
      .getByRole("checkbox", { name: "Select row notes" })
      .getAttribute("aria-checked"),
  ).toBe("false");
});

it("counts expanded rows for pagination and supports a designated hierarchy column", () => {
  const { rerender } = render(
    <DataTable
      rows={nestedRows}
      columns={[
        { id: "id", header: "ID", accessor: nestedId },
        ...nestedColumns,
      ]}
      getRowId={nestedId}
      getSubRows={children}
      expandedRowIds={["projects", "archive"]}
      onExpandedRowIdsChange={() => {}}
      expansionColumnId="name"
      pageSize={2}
    />,
  );
  expect(screen.getByText("Page 1 of 3")).toBeTruthy();
  expect(
    screen.getByRole("button", { name: "Collapse row projects" }).closest("td")
      ?.textContent,
  ).toBe("Projects");
  fireEvent.click(screen.getByRole("button", { name: "Next page" }));
  expect(screen.getByText("Notes")).toBeTruthy();
  rerender(
    <DataTable
      aria-labelledby="files-heading"
      rows={nestedRows}
      columns={nestedColumns}
      getRowId={nestedId}
      getSubRows={children}
      expandedRowIds={[]}
      onExpandedRowIdsChange={() => {}}
      pageSize={2}
    />,
  );
  expect(screen.queryByRole("navigation", { name: "Pagination" })).toBeNull();
  expect(screen.getByRole("table").getAttribute("aria-labelledby")).toBe(
    "files-heading",
  );
});

describe("DataTable", () => {
  it("keeps nested Table and DataTable alignment independent of its own cells", () => {
    const style = document.createElement("style");
    style.textContent = [
      "src/react/components/Table/Table.css",
      "src/react/components/DataTable/DataTable.css",
    ]
      .map((path) => readFileSync(path, "utf8"))
      .join("\n");
    document.head.append(style);
    try {
      render(
        <DataTable
          aria-label="Outer"
          verticalAlign="bottom"
          rows={rows.slice(0, 1)}
          getRowId={getRowId}
          columns={[
            {
              id: "nested",
              header: "Nested tables",
              cell: () => (
                <>
                  <Table
                    aria-label="Inner table"
                    columns={[{ key: "name", header: "Name" }]}
                    rows={[{ name: "Inner" }]}
                  />
                  <DataTable
                    aria-label="Inner data table"
                    rows={rows.slice(0, 1)}
                    columns={columns}
                    getRowId={getRowId}
                  />
                </>
              ),
            },
          ]}
        />,
      );
      const innerTable = screen.getByRole("table", { name: "Inner table" });
      expect(
        getComputedStyle(innerTable.querySelector("td")!).verticalAlign,
      ).toBe("top");
      const innerDataTable = screen.getByRole("table", {
        name: "Inner data table",
      });
      expect(
        getComputedStyle(innerDataTable.querySelector("td")!).verticalAlign,
      ).toBe("top");
      expect(
        getComputedStyle(
          innerDataTable.querySelector(".dn-base-ui-data-table-cell")!,
        ).alignItems,
      ).toBe("center");
    } finally {
      style.remove();
    }
  });

  it.each([undefined, "top", "middle", "bottom"] as const)(
    "aligns data, sort headers, and selection controls with %s",
    (verticalAlign) => {
      const style = document.createElement("style");
      style.textContent = [
        "src/react/components/Checkbox/Checkbox.css",
        "src/react/components/Table/Table.css",
        "src/react/components/DataTable/DataTable.css",
      ]
        .map((path) => readFileSync(path, "utf8"))
        .join("\n");
      document.head.append(style);
      try {
        render(
          <DataTable
            rows={rows}
            verticalAlign={verticalAlign}
            columns={[
              ...columns,
              {
                id: "note",
                header: "Note",
                sortable: false,
                cell: () => "Ready",
              },
            ]}
            getRowId={getRowId}
            selectedRowIds={[]}
            onSelectedRowIdsChange={vi.fn()}
          />,
        );
        const header = screen.getByRole("checkbox", {
          name: "Select all rows",
        });
        const body = screen.getByRole("checkbox", { name: "Select row a" });
        for (const control of [header, body]) {
          const cell = control.closest("th,td")!;
          expect(getComputedStyle(cell).display).toBe("table-cell");
          expect(getComputedStyle(cell).verticalAlign).toBe(
            verticalAlign ?? "middle",
          );
          expect(getComputedStyle(control).display).toBe("grid");
        }
        expect(
          getComputedStyle(screen.getByRole("cell", { name: "Ada" }))
            .verticalAlign,
        ).toBe(verticalAlign ?? "top");
        expect(
          getComputedStyle(screen.getByRole("columnheader", { name: "Name" }))
            .verticalAlign,
        ).toBe(verticalAlign ?? "top");
        expect(
          getComputedStyle(screen.getByRole("columnheader", { name: "Note" }))
            .verticalAlign,
        ).toBe(verticalAlign ?? "top");
        const alignment = {
          top: "flex-start",
          middle: "center",
          bottom: "flex-end",
        }[verticalAlign ?? "middle"];
        expect(
          getComputedStyle(
            screen.getByRole("cell", { name: "Ada" }).firstElementChild!,
          ).alignItems,
        ).toBe(alignment);
        expect(
          getComputedStyle(screen.getByRole("button", { name: "Name" }))
            .alignItems,
        ).toBe(alignment);
      } finally {
        style.remove();
      }
    },
  );

  it("sorts raw values separately from rich cell content", () => {
    render(<DataTable rows={rows} columns={columns} getRowId={getRowId} />);
    fireEvent.click(screen.getByRole("button", { name: "Count" }));
    expect(
      screen
        .getAllByRole("row")
        .slice(1)
        .map((row) => row.textContent),
    ).toEqual(["Grace3 apps", "Linus11 apps", "Ada20 apps"]);
    expect(
      screen
        .getByRole("columnheader", { name: "Count" })
        .getAttribute("aria-sort"),
    ).toBe("ascending");
  });

  it("keeps selection across pages and selects the entire supplied dataset", () => {
    function Example() {
      const [selectedRowIds, onSelectedRowIdsChange] = React.useState<string[]>(
        [],
      );
      return (
        <DataTable
          rows={rows}
          columns={columns}
          getRowId={getRowId}
          pageSize={1}
          selectedRowIds={selectedRowIds}
          onSelectedRowIdsChange={onSelectedRowIdsChange}
        />
      );
    }
    render(<Example />);
    fireEvent.click(
      screen.getByRole("checkbox", { name: "Select row a" }).closest("td")!,
    );
    expect(
      screen
        .getByRole("checkbox", { name: "Select all rows" })
        .getAttribute("aria-checked"),
    ).toBe("mixed");
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(
      screen
        .getByRole("checkbox", { name: "Select row b" })
        .getAttribute("aria-checked"),
    ).toBe("false");
    fireEvent.click(screen.getByRole("checkbox", { name: "Select all rows" }));
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(
      screen
        .getByRole("checkbox", { name: "Select row c" })
        .getAttribute("aria-checked"),
    ).toBe("true");
  });

  it("keeps the current row distinct from checkbox selection after sorting", () => {
    const onSelectedRowIdsChange = vi.fn();
    render(
      <DataTable
        rows={rows}
        columns={columns}
        getRowId={getRowId}
        isRowActive={(row) => row.id === "b"}
        selectedRowIds={["a"]}
        onSelectedRowIdsChange={onSelectedRowIdsChange}
      />,
    );
    const graceCheckbox = screen.getByRole("checkbox", {
      name: "Select row b",
    });
    const adaCheckbox = screen.getByRole("checkbox", { name: "Select row a" });
    const grace = graceCheckbox.closest("tr")!;
    const ada = adaCheckbox.closest("tr")!;

    expect(grace.getAttribute("aria-current")).toBe("true");
    expect(graceCheckbox.getAttribute("aria-checked")).toBe("false");
    expect(ada.hasAttribute("aria-current")).toBe(false);
    expect(adaCheckbox.getAttribute("aria-checked")).toBe("true");

    fireEvent.click(screen.getByRole("button", { name: "Count" }));
    expect(screen.getAllByRole("row")[1]).toBe(grace);
    fireEvent.click(graceCheckbox);
    expect(onSelectedRowIdsChange).toHaveBeenCalledWith(["a", "b"]);
    expect(grace.getAttribute("aria-current")).toBe("true");
  });

  it("shows pagination automatically only when there is more than one page", () => {
    const { rerender } = render(
      <DataTable
        rows={rows}
        columns={columns}
        getRowId={getRowId}
        pageSize={3}
      />,
    );
    expect(screen.queryByRole("navigation", { name: "Pagination" })).toBeNull();
    expect(screen.getAllByRole("row")).toHaveLength(4);

    rerender(
      <DataTable
        rows={rows}
        columns={columns}
        getRowId={getRowId}
        pageSize={2}
      />,
    );
    expect(screen.getByText("Page 1 of 2")).toBeTruthy();
    const table = screen.getByRole("table") as HTMLTableElement;
    const viewport = table.closest(".dn-base-ui-scroll-area-viewport");
    expect(table.tHead?.closest(".dn-base-ui-scroll-area-viewport")).toBe(
      viewport,
    );
    expect(
      screen
        .getByRole("navigation", { name: "Pagination" })
        .closest(".dn-base-ui-scroll-area-viewport"),
    ).toBeNull();
    expect(
      screen
        .getByRole("button", { name: "Next page" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("tertiary");
    expect(screen.getAllByRole("row")).toHaveLength(3);
  });

  it("supports an always-visible single page and a scroll-only mode", () => {
    const { rerender } = render(
      <DataTable
        rows={rows}
        columns={columns}
        getRowId={getRowId}
        pagination="always"
      />,
    );
    expect(screen.getByText("Page 1 of 1")).toBeTruthy();

    rerender(
      <DataTable
        rows={rows}
        columns={columns}
        getRowId={getRowId}
        pagination="never"
        pageSize={1}
      />,
    );
    expect(screen.queryByRole("navigation", { name: "Pagination" })).toBeNull();
    expect(screen.getAllByRole("row")).toHaveLength(4);
  });

  it("uses its surrounding scroll area and retains pagination when scroll is false", () => {
    const manyRows = Array.from({ length: 26 }, (_, index) => ({
      id: String(index),
      name: `Employee ${index + 1}`,
      count: index,
    }));
    const { container } = render(
      <ScrollArea>
        <DataTable
          rows={manyRows}
          columns={columns}
          getRowId={getRowId}
          scroll={false}
        />
      </ScrollArea>,
    );
    const viewport = container.querySelector(
      ".dn-base-ui-scroll-area-viewport",
    );
    const table = screen.getByRole("table");
    const pagination = screen.getByRole("navigation", { name: "Pagination" });
    expect(viewport).toBeTruthy();
    expect(table.closest(".dn-base-ui-scroll-area-viewport")).toBe(viewport);
    expect(pagination.closest(".dn-base-ui-scroll-area-viewport")).toBe(
      viewport,
    );
    expect(screen.getAllByRole("row")).toHaveLength(26);
    expect(screen.getByText("Page 1 of 2")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(screen.getAllByRole("row")).toHaveLength(2);
    expect(screen.getByRole("cell", { name: "Employee 26" })).toBeTruthy();
  });

  it("separates row opening from selection and nested actions", () => {
    const open = vi.fn();
    const select = vi.fn();
    render(
      <DataTable
        rows={rows}
        columns={[
          ...columns,
          {
            id: "action",
            header: "Actions",
            cell: () => <button>Inspect</button>,
          },
        ]}
        getRowId={getRowId}
        onRowClick={open}
        selectedRowIds={[]}
        onSelectedRowIdsChange={select}
      />,
    );
    fireEvent.click(screen.getAllByRole("button", { name: "Inspect" })[0]);
    expect(open).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("checkbox", { name: "Select row a" }));
    expect(open).not.toHaveBeenCalled();
    expect(select).toHaveBeenCalledWith(["a"]);
    fireEvent.click(screen.getByRole("cell", { name: "Ada" }));
    expect(open).toHaveBeenCalledWith(rows[0]);
    expect(select).toHaveBeenCalledTimes(1);
  });

  it("replaces the entire table with errors and retains headers while loading", () => {
    const { rerender } = render(
      <DataTable rows={rows} columns={columns} getRowId={getRowId} loading />,
    );
    expect(screen.getByRole("table").getAttribute("aria-busy")).toBe("true");
    expect(screen.getByRole("columnheader", { name: "Name" })).toBeTruthy();
    expect(screen.queryByText("Ada")).toBeNull();
    rerender(
      <DataTable
        rows={rows}
        columns={columns}
        getRowId={getRowId}
        loading
        error={{ title: "Unable to load" }}
      />,
    );
    expect(screen.queryByRole("table")).toBeNull();
    expect(screen.queryByRole("navigation")).toBeNull();
    expect(screen.getByText("Unable to load")).toBeTruthy();
  });
});

it("sorts from the complete header cell while preserving keyboard button access", () => {
  render(
    <DataTable
      rows={rows}
      columns={[
        ...columns,
        { id: "actions", header: "Actions", cell: () => "Details" },
      ]}
      getRowId={getRowId}
    />,
  );
  const header = screen.getByRole("columnheader", { name: "Count" });
  expect(
    header.classList.contains("dn-base-ui-data-table-sortable-header"),
  ).toBe(true);
  expect(
    screen
      .getByRole("columnheader", { name: "Actions" })
      .classList.contains("dn-base-ui-data-table-sortable-header"),
  ).toBe(false);
  fireEvent.click(header);
  expect(header.getAttribute("aria-sort")).toBe("ascending");
  fireEvent.click(screen.getByRole("button", { name: "Count" }));
  expect(header.getAttribute("aria-sort")).toBe("descending");
});

it("does not sort when clicking a loading header cell", () => {
  render(
    <DataTable rows={rows} columns={columns} getRowId={getRowId} loading />,
  );
  const header = screen.getByRole("columnheader", { name: "Count" });
  fireEvent.click(header);
  expect(header.getAttribute("aria-sort")).toBe("none");
});

it("shows DataTable dividers by default with an explicit opt-out while simple Table remains opt-in", () => {
  const { rerender } = render(
    <DataTable rows={rows} columns={columns} getRowId={getRowId} />,
  );
  expect(screen.getByRole("table").hasAttribute("data-dn-dividers")).toBe(true);
  rerender(
    <DataTable
      rows={rows}
      columns={columns}
      getRowId={getRowId}
      dividers={false}
    />,
  );
  expect(screen.getByRole("table").hasAttribute("data-dn-dividers")).toBe(
    false,
  );
  rerender(
    <Table
      rows={[{ name: "Ada" }]}
      columns={[{ key: "name", header: "Name" }]}
    />,
  );
  expect(screen.getByRole("table").hasAttribute("data-dn-dividers")).toBe(
    false,
  );
});

it("restores enabled row dividers when loading finishes", () => {
  const { rerender } = render(
    <DataTable
      rows={rows}
      columns={columns}
      getRowId={getRowId}
      dividers
      loading
    />,
  );
  expect(screen.getByRole("table").hasAttribute("data-dn-dividers")).toBe(
    false,
  );

  rerender(
    <DataTable rows={rows} columns={columns} getRowId={getRowId} dividers />,
  );
  expect(screen.getByRole("table").hasAttribute("data-dn-dividers")).toBe(true);
});

it("announces an empty dataset with retained headers, an actionable empty state, and no pagination", () => {
  const invite = vi.fn();
  const { rerender } = render(
    <DataTable
      rows={[]}
      columns={columns}
      getRowId={getRowId}
      emptyState={{
        title: "No employees",
        subtitle: "Invite your first employee",
        action: { label: "Invite employee", onClick: invite },
      }}
      style={{ height: 500 }}
    />,
  );
  expect(screen.getByRole("columnheader", { name: "Name" })).toBeTruthy();
  expect(screen.getByRole("status").textContent).toContain("No employees");
  expect(screen.queryByRole("navigation", { name: "Pagination" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Invite employee" }));
  expect(invite).toHaveBeenCalledOnce();
  rerender(
    <DataTable
      rows={[]}
      columns={columns}
      getRowId={getRowId}
      loading
      emptyState={{ title: "No employees" }}
    />,
  );
  expect(screen.queryByText("No employees")).toBeNull();
  expect(screen.getByRole("status").textContent).toBe("Loading table");
});

it("activates focusable native rows with Enter or Space without selecting them", async () => {
  const user = userEvent.setup();
  const open = vi.fn();
  const select = vi.fn();
  render(
    <DataTable
      rows={rows}
      columns={columns}
      getRowId={getRowId}
      onRowClick={open}
      selectedRowIds={[]}
      onSelectedRowIdsChange={select}
    />,
  );
  const row = screen.getByRole("cell", { name: "Ada" }).closest("tr")!;
  expect(row.getAttribute("tabindex")).toBe("0");
  expect(row.hasAttribute("role")).toBe(false);
  row.focus();
  await user.keyboard("{Enter}");
  await user.keyboard(" ");
  expect(open).toHaveBeenCalledTimes(2);
  expect(open).toHaveBeenNthCalledWith(1, rows[0]);
  expect(open).toHaveBeenNthCalledWith(2, rows[0]);
  expect(select).not.toHaveBeenCalled();
  fireEvent.keyDown(row, { key: "Enter", repeat: true });
  expect(open).toHaveBeenCalledTimes(2);
});

it("keeps nested controls independent from keyboard row activation and preserves semantic colors", async () => {
  const user = userEvent.setup();
  const open = vi.fn();
  const inspect = vi.fn();
  const select = vi.fn();
  const { rerender } = render(
    <DataTable
      rows={rows}
      columns={[
        ...columns,
        {
          id: "actions",
          header: "Actions",
          color: () => "warning",
          cell: () => <button onClick={inspect}>Inspect</button>,
        },
      ]}
      getRowId={getRowId}
      getRowColor={() => "destructive"}
      onRowClick={open}
      selectedRowIds={[]}
      onSelectedRowIdsChange={select}
    />,
  );
  const action = screen.getAllByRole("button", { name: "Inspect" })[0];
  action.focus();
  await user.keyboard("{Enter}");
  expect(inspect).toHaveBeenCalledOnce();
  expect(open).not.toHaveBeenCalled();
  const checkbox = screen.getByRole("checkbox", { name: "Select row a" });
  checkbox.focus();
  await user.keyboard(" ");
  expect(select).toHaveBeenCalledWith(["a"]);
  expect(open).not.toHaveBeenCalled();
  expect(action.closest("td")?.getAttribute("data-dn-color")).toBe("warning");
  expect(action.closest("tr")?.getAttribute("data-dn-color")).toBe(
    "destructive",
  );
  rerender(<DataTable rows={rows} columns={columns} getRowId={getRowId} />);
  expect(
    screen
      .getByRole("cell", { name: "Ada" })
      .closest("tr")
      ?.hasAttribute("tabindex"),
  ).toBe(false);
});

it("reports pointer hover for original records after sorting without enabling row activation", () => {
  const onRowHover = vi.fn();
  render(
    <DataTable
      rows={rows}
      columns={columns}
      getRowId={getRowId}
      onRowHover={onRowHover}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: "Count" }));
  const grace = screen.getAllByRole("row")[1];
  expect(grace.textContent).toContain("Grace");
  expect(grace.hasAttribute("tabindex")).toBe(false);
  fireEvent.mouseEnter(grace);
  fireEvent.mouseLeave(grace);
  expect(onRowHover.mock.calls).toEqual([[rows[1]], [undefined]]);
});

it("shares its padding with sortable headers and pagination", () => {
  const { container } = render(
    <DataTable
      rows={[{ id: "1", name: "Ada" }]}
      columns={[{ id: "name", header: "Name", accessor: (row) => row.name }]}
      getRowId={(row) => row.id}
      padding="lg"
      pagination="always"
      border="border"
    />,
  );
  const wrapper = container.querySelector(".dn-base-ui-data-table")!;
  expect(wrapper.getAttribute("data-dn-padding")).toBe("lg");
  expect(
    container
      .querySelector(".dn-base-ui-data-table-sort")
      ?.getAttribute("data-dn-padding"),
  ).toBe("lg");
  expect(
    container
      .querySelector(".dn-base-ui-data-table-pagination")
      ?.hasAttribute("data-dn-padding"),
  ).toBe(false);
  const styles = readFileSync(
    "src/react/components/DataTable/DataTable.css",
    "utf8",
  );
  expect(styles).toMatch(
    /\.dn-base-ui-data-table-pagination\s*\{[^}]*padding:[^;]*--dn-padding-scale/s,
  );
});
