import { createPortal } from "react-dom";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DataTable } from "./DataTable";

const rows = Array.from({ length: 8 }, (_, index) => ({
  id: String(index),
  name: `Employee ${index}`,
}));
const columns = [
  {
    id: "name",
    header: "Name",
    accessor: (row: (typeof rows)[number]) => row.name,
  },
];
const getRowId = (row: (typeof rows)[number]) => row.id;

afterEach(() => vi.restoreAllMocks());

describe("DataTable boundaries", () => {
  it("does not open or select a row when its custom portal action runs", () => {
    const open = vi.fn();
    const select = vi.fn();
    const action = vi.fn();
    render(
      <DataTable
        rows={rows.slice(0, 1)}
        columns={[
          ...columns,
          {
            id: "actions",
            header: "Actions",
            cell: () =>
              createPortal(
                <button onClick={action}>Portal action</button>,
                document.body,
              ),
          },
        ]}
        getRowId={getRowId}
        selectedRowIds={[]}
        onSelectedRowIdsChange={select}
        onRowClick={open}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Portal action" }));
    expect(action).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(screen.getByRole("button", { name: "Portal action" }), {
      key: "Enter",
    });
    fireEvent.keyDown(screen.getByRole("button", { name: "Portal action" }), {
      key: " ",
    });
    expect(open).not.toHaveBeenCalled();
    expect(select).not.toHaveBeenCalled();
  });

  it("keeps the entire header selection cell inactive while loading", () => {
    const select = vi.fn();
    render(
      <DataTable
        rows={rows}
        columns={columns}
        getRowId={getRowId}
        selectedRowIds={[]}
        onSelectedRowIdsChange={select}
        loading
      />,
    );
    fireEvent.click(
      screen.getByRole("checkbox", { name: "Select all rows" }).closest("th")!,
    );
    expect(select).not.toHaveBeenCalled();
  });

  it("fits rows to measured available height and updates when resized", () => {
    let height = 200;
    const footerHeight = 48;
    const resizeCallbacks: Array<() => void> = [];
    vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockImplementation(
      function (this: HTMLElement) {
        if (!this.classList.contains("dn-base-ui-data-table-body")) return 0;
        return height - (this.nextElementSibling ? footerHeight : 0);
      },
    );
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
      function (this: HTMLElement) {
        return {
          width: 480,
          height: this.classList.contains("dn-base-ui-data-table-pagination")
            ? footerHeight
            : this.tagName === "THEAD"
              ? 32
              : this.tagName === "TR"
                ? 48
                : 0,
          top: 0,
          left: 0,
          bottom: 0,
          right: 480,
          x: 0,
          y: 0,
          toJSON: () => ({}),
        };
      },
    );
    const originalObserver = globalThis.ResizeObserver;
    class MeasurementObserver {
      constructor(callback: ResizeObserverCallback) {
        resizeCallbacks.push(() =>
          callback([], this as unknown as ResizeObserver),
        );
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal("ResizeObserver", MeasurementObserver);
    try {
      const { rerender } = render(
        <DataTable rows={rows} columns={columns} getRowId={getRowId} />,
      );
      expect(screen.getAllByRole("row")).toHaveLength(3);
      expect(screen.getByText("Page 1 of 4")).toBeTruthy();
      height = 300;
      act(() => resizeCallbacks.forEach((resize) => resize()));
      expect(screen.getAllByRole("row")).toHaveLength(5);
      expect(screen.getByText("Page 1 of 2")).toBeTruthy();
      height = 32 + rows.length * 48;
      act(() => resizeCallbacks.forEach((resize) => resize()));
      expect(screen.getAllByRole("row")).toHaveLength(9);
      expect(
        screen.queryByRole("navigation", { name: "Pagination" }),
      ).toBeNull();
      height -= 1;
      act(() => resizeCallbacks.forEach((resize) => resize()));
      expect(screen.getByText("Page 1 of 2")).toBeTruthy();
      rerender(
        <DataTable
          rows={rows}
          columns={columns}
          getRowId={getRowId}
          scroll={false}
        />,
      );
      expect(screen.getAllByRole("row")).toHaveLength(9);
      expect(
        screen.queryByRole("navigation", { name: "Pagination" }),
      ).toBeNull();
    } finally {
      vi.stubGlobal("ResizeObserver", originalObserver);
    }
  });

  it("lets an explicit page size override measured capacity", () => {
    vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(100);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
      function (this: HTMLElement) {
        return {
          width: 480,
          height:
            this.tagName === "THEAD" ? 32 : this.tagName === "TR" ? 48 : 0,
          top: 0,
          left: 0,
          bottom: 0,
          right: 480,
          x: 0,
          y: 0,
          toJSON: () => ({}),
        };
      },
    );
    render(
      <DataTable
        rows={rows}
        columns={columns}
        getRowId={getRowId}
        pageSize={5}
      />,
    );
    expect(screen.getAllByRole("row")).toHaveLength(6);
  });
});

it("refits from measured row geometry when cell padding changes without changing size", () => {
  let measuredRowHeight = 42;
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockImplementation(
    function (this: HTMLElement) {
      return this.classList.contains("dn-base-ui-data-table-body") ? 220 : 0;
    },
  );
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    function (this: HTMLElement) {
      return {
        width: 480,
        height:
          this.tagName === "THEAD"
            ? 32
            : this.tagName === "TR"
              ? measuredRowHeight
              : 0,
        top: 0,
        left: 0,
        bottom: 0,
        right: 480,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      };
    },
  );
  const { rerender } = render(
    <DataTable
      rows={rows}
      columns={columns}
      getRowId={getRowId}
      padding="md"
    />,
  );
  expect(screen.getAllByRole("row")).toHaveLength(5);
  measuredRowHeight = 50;
  rerender(
    <DataTable
      rows={rows}
      columns={columns}
      getRowId={getRowId}
      padding="lg"
    />,
  );
  expect(screen.getAllByRole("row")).toHaveLength(4);
  expect(screen.getByRole("table").hasAttribute("data-dn-size")).toBe(false);
  measuredRowHeight = 30;
  rerender(
    <DataTable
      rows={rows}
      columns={columns}
      getRowId={getRowId}
      padding="sm"
    />,
  );
  expect(screen.getAllByRole("row")).toHaveLength(7);
});

it.each(["none", "lg"] as const)(
  "keeps default table padding local inside a %s parent",
  (padding) => {
    render(
      <div data-dn-padding={padding}>
        <DataTable rows={rows} columns={columns} getRowId={getRowId} />
      </div>,
    );
    const wrapper = screen.getByRole("table").closest(".dn-base-ui-data-table");
    expect(wrapper?.getAttribute("data-dn-padding")).toBe("md");
    expect(
      screen
        .getByRole("button", { name: "Name" })
        .getAttribute("data-dn-padding"),
    ).toBe("md");
  },
);
