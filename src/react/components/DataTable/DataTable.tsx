import * as React from "react";
import {
  getCoreRowModel,
  getExpandedRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import type { DensityColor } from "../../../core/index";
import type { TableProps } from "../Table/Table";
import { getTableRowInteractionProps } from "../Table/tableRowInteractions";
import { getRowPaddingStyle } from "../../shared/rowPadding";
import { Button } from "../Button/Button";
import { Checkbox } from "../Checkbox/Checkbox";
import { Pagination } from "../Pagination/Pagination";
import { ScrollArea } from "../ScrollArea/ScrollArea";
import { Skeleton } from "../Skeleton/Skeleton";
import { EmptyState, type EmptyStateProps } from "../EmptyState/EmptyState";
import { ErrorState, type ErrorStateProps } from "../ErrorState/ErrorState";
import { ChevronRight } from "../../shared/icons/ChevronRight";
import "../Table/Table.css";
import "./DataTable.css";

type DataTableValue = string | number | boolean | Date | null | undefined;
export type DataTableColumn<T> = {
  id: string;
  header: React.ReactNode;
  accessor?: (row: T) => DataTableValue;
  cell?: (row: T) => React.ReactNode;
  color?: (row: T) => DensityColor | undefined;
  sortable?: boolean;
};
export type DataTableProps<T> = Omit<
  TableProps,
  | "rows"
  | "columns"
  | "getRowColor"
  | "isRowActive"
  | "onRowClick"
  | "onRowHover"
> & {
  rows: T[];
  columns: DataTableColumn<T>[];
  getRowId: (row: T) => string;
  getSubRows?: (row: T) => T[] | undefined;
  expandedRowIds?: string[];
  onExpandedRowIdsChange?: (ids: string[]) => void;
  expansionColumnId?: string;
  getRowColor?: (row: T) => DensityColor | undefined;
  isRowActive?: (row: T) => boolean;
  selectedRowIds?: string[];
  onSelectedRowIdsChange?: (ids: string[]) => void;
  onRowClick?: (row: T) => void;
  onRowHover?: (row: T | undefined) => void;
  pagination?: "auto" | "always" | "never";
  pageSize?: number;
  loading?: boolean;
  loadingLabel?: string;
  emptyState?: EmptyStateProps;
  error?: ErrorStateProps;
};

export function DataTable<T>({
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  rows,
  columns,
  getRowId,
  getSubRows,
  expandedRowIds = [],
  onExpandedRowIdsChange,
  expansionColumnId = columns[0]?.id,
  getRowColor,
  isRowActive,
  selectedRowIds = [],
  onSelectedRowIdsChange,
  onRowClick,
  onRowHover,
  pagination = "auto",
  pageSize,
  loading = false,
  loadingLabel = "Loading table",
  emptyState,
  error,
  size,
  emphasis,
  padding = false,
  cellPadding = "md",
  dividers = true,
  zebra = false,
  hover = false,
  border = "none",
  scroll = true,
  scrollbarVisibility = "hover",
  className,
  style,
}: DataTableProps<T>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [page, setPage] = React.useState(1);
  const [capacity, setCapacity] = React.useState<{
    withFooter: number;
    withoutFooter: number;
  }>();
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const tableRef = React.useRef<HTMLTableElement>(null);
  const footerRef = React.useRef<HTMLDivElement>(null);
  const definitions = React.useMemo<ColumnDef<T>[]>(
    () =>
      columns.map((column) => ({
        id: column.id,
        accessorFn: column.accessor,
        enableSorting: column.sortable !== false && !!column.accessor,
        sortDescFirst: false,
      })),
    [columns],
  );
  const table = useReactTable({
    data: rows,
    columns: definitions,
    getRowId,
    getSubRows,
    state: {
      sorting,
      expanded: Object.fromEntries(expandedRowIds.map((id) => [id, true])),
    },
    autoResetExpanded: false,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
  });
  const sortedRows = table.getRowModel().rows;
  const suppliedRows = table.getCoreRowModel().flatRows;
  const validPageSize =
    pageSize === undefined
      ? undefined
      : Math.max(1, Math.floor(Number.isFinite(pageSize) ? pageSize : 1));
  const measuredCapacity = scroll ? capacity : undefined;
  const showPagination =
    sortedRows.length > 0 &&
    (pagination === "always" ||
      (pagination === "auto" &&
        sortedRows.length >
          (validPageSize ?? measuredCapacity?.withoutFooter ?? 25)));
  const effectivePageSize = validPageSize ?? measuredCapacity?.withFooter ?? 25;
  const totalPages = showPagination
    ? Math.max(1, Math.ceil(sortedRows.length / effectivePageSize))
    : 1;
  const currentPage = Math.min(page, totalPages);
  const visibleRows = showPagination
    ? sortedRows.slice(
        (currentPage - 1) * effectivePageSize,
        currentPage * effectivePageSize,
      )
    : sortedRows;
  const selected = new Set(selectedRowIds);
  const allSelected =
    suppliedRows.length > 0 &&
    suppliedRows.every((row) => selected.has(row.id));
  const someSelected = suppliedRows.some((row) => selected.has(row.id));
  const selectionEnabled = !!onSelectedRowIdsChange;
  const toggleRow = (id: string) =>
    onSelectedRowIdsChange?.(
      selected.has(id)
        ? selectedRowIds.filter((value) => value !== id)
        : [...selectedRowIds, id],
    );
  const toggleAll = () => {
    if (loading || rows.length === 0) return;
    const suppliedIds = new Set(suppliedRows.map((row) => row.id));
    onSelectedRowIdsChange?.(
      allSelected
        ? selectedRowIds.filter((id) => !suppliedIds.has(id))
        : [...new Set([...selectedRowIds, ...suppliedIds])],
    );
  };

  React.useLayoutEffect(() => {
    const body = bodyRef.current;
    const element = tableRef.current;
    if (!scroll || !body || !element || error) return;
    const measure = () => {
      const height = body.clientHeight;
      const headerHeight = element.tHead?.getBoundingClientRect().height ?? 0;
      const rowHeight =
        element.tBodies[0]?.rows[0]?.getBoundingClientRect().height ?? 0;
      if (height <= 0 || rowHeight <= 0) return;
      const footerHeight =
        footerRef.current?.getBoundingClientRect().height ?? 0;
      const withFooter = Math.max(
        1,
        Math.floor((height - headerHeight) / rowHeight),
      );
      // Check whether all rows fit using the space before pagination takes a share.
      const withoutFooter = Math.max(
        1,
        Math.floor((height + footerHeight - headerHeight) / rowHeight),
      );
      setCapacity((previous) =>
        previous?.withFooter === withFooter &&
        previous.withoutFooter === withoutFooter
          ? previous
          : { withFooter, withoutFooter },
      );
    };
    measure();
    const observer =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(measure);
    observer?.observe(body);
    observer?.observe(element);
    if (footerRef.current) observer?.observe(footerRef.current);
    return () => observer?.disconnect();
  }, [
    sortedRows.length,
    columns,
    size,
    cellPadding,
    loading,
    error,
    scroll,
    showPagination,
  ]);

  const isEmpty = !loading && rows.length === 0;
  const rowInteractions = { onRowClick, onRowHover };
  const tableContent = error ? null : (
    <>
      <table
        ref={tableRef}
        className="dn-base-ui-table"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-busy={loading || undefined}
        data-dn-size={size}
        data-dn-emphasis={emphasis}
        data-dn-dividers={dividers && !loading ? "" : undefined}
        data-dn-zebra={zebra ? "" : undefined}
        data-dn-row-hover={hover || onRowClick ? "" : undefined}
        data-dn-cell-padding={cellPadding}
        style={getRowPaddingStyle(cellPadding)}
      >
        <thead>
          <tr>
            {selectionEnabled && (
              <th
                scope="col"
                className="dn-base-ui-data-table-select"
                onClick={(event) => {
                  if (
                    !loading &&
                    !(event.target as Element).closest(
                      "[role=checkbox],input,button",
                    )
                  )
                    toggleAll();
                }}
              >
                <Checkbox
                  aria-label="Select all rows"
                  checked={allSelected}
                  indeterminate={someSelected && !allSelected}
                  disabled={loading || !rows.length}
                  onCheckedChange={toggleAll}
                />
              </th>
            )}
            {columns.map((column) => {
              const instance = table.getColumn(column.id)!;
              const sorted = instance.getIsSorted();
              const sort = () => {
                instance.toggleSorting();
                setPage(1);
              };
              return (
                <th
                  scope="col"
                  key={column.id}
                  className={
                    instance.getCanSort()
                      ? "dn-base-ui-data-table-sortable-header"
                      : undefined
                  }
                  onClick={
                    instance.getCanSort()
                      ? (event) => {
                          if (!loading && event.target === event.currentTarget)
                            sort();
                        }
                      : undefined
                  }
                  aria-sort={
                    instance.getCanSort()
                      ? sorted === "asc"
                        ? "ascending"
                        : sorted === "desc"
                          ? "descending"
                          : "none"
                      : undefined
                  }
                >
                  {instance.getCanSort() ? (
                    <Button
                      appearance="ghost"
                      emphasis="secondary"
                      radius="none"
                      className="dn-base-ui-data-table-sort"
                      disabled={loading}
                      onClick={sort}
                    >
                      {column.header}
                      {sorted && (
                        <span aria-hidden="true">
                          {sorted === "asc" ? " ↑" : " ↓"}
                        </span>
                      )}
                    </Button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from(
                {
                  length: Math.min(
                    effectivePageSize,
                    Math.max(1, visibleRows.length),
                  ),
                },
                (_, index) => (
                  <tr key={index}>
                    {selectionEnabled && (
                      <td>
                        <Skeleton pulse />
                      </td>
                    )}
                    {columns.map((column) => (
                      <td key={column.id}>
                        <Skeleton pulse />
                      </td>
                    ))}
                  </tr>
                ),
              )
            : visibleRows.map((row) => (
                <tr
                  key={row.id}
                  aria-current={isRowActive?.(row.original) || undefined}
                  data-dn-color={getRowColor?.(row.original)}
                  {...getTableRowInteractionProps(
                    row.original,
                    rowInteractions,
                  )}
                >
                  {selectionEnabled && (
                    <td
                      className="dn-base-ui-data-table-select"
                      onClick={(event) => {
                        event.stopPropagation();
                        if (
                          !(event.target as Element).closest(
                            "[role=checkbox],input,button",
                          )
                        )
                          toggleRow(row.id);
                      }}
                    >
                      <Checkbox
                        aria-label={`Select row ${row.id}`}
                        checked={selected.has(row.id)}
                        onCheckedChange={() => toggleRow(row.id)}
                      />
                    </td>
                  )}
                  {columns.map((column) => (
                    <td
                      key={column.id}
                      data-dn-color={column.color?.(row.original)}
                    >
                      <div
                        className="dn-base-ui-data-table-cell"
                        data-dn-hierarchy={
                          getSubRows && column.id === expansionColumnId
                            ? ""
                            : undefined
                        }
                        style={
                          getSubRows && column.id === expansionColumnId
                            ? ({
                                "--dn-data-table-row-depth": row.depth,
                              } as React.CSSProperties)
                            : undefined
                        }
                      >
                        {getSubRows &&
                          column.id === expansionColumnId &&
                          (row.getCanExpand() ? (
                            <Button
                              appearance="ghost"
                              emphasis="secondary"
                              square
                              className="dn-base-ui-data-table-disclosure"
                              aria-label={`${row.getIsExpanded() ? "Collapse" : "Expand"} row ${row.id}`}
                              aria-expanded={row.getIsExpanded()}
                              disabled={!onExpandedRowIdsChange}
                              onClick={() =>
                                onExpandedRowIdsChange?.(
                                  row.getIsExpanded()
                                    ? expandedRowIds.filter(
                                        (id) => id !== row.id,
                                      )
                                    : [...expandedRowIds, row.id],
                                )
                              }
                            >
                              <ChevronRight className="dn-indicator-sm dn-supporting-icon" />
                            </Button>
                          ) : (
                            <span
                              className="dn-base-ui-data-table-disclosure-spacer"
                              aria-hidden="true"
                            />
                          ))}
                        {column.cell
                          ? column.cell(row.original)
                          : String(column.accessor?.(row.original) ?? "")}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
        </tbody>
      </table>
      {isEmpty && <EmptyState {...emptyState} />}
    </>
  );

  return (
    <div
      className={[
        "dn-base-ui-table-wrapper",
        "dn-base-ui-data-table",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-dn-border={border}
      data-dn-padding={padding ? undefined : "false"}
      data-dn-radius="sm"
      data-dn-size={size}
      data-dn-table-scroll={scroll ? undefined : "false"}
      style={style}
    >
      {error ? (
        <ErrorState {...error} />
      ) : (
        <>
          {loading && (
            <span className="dn-base-ui-data-table-announcement" role="status">
              {loadingLabel}
            </span>
          )}
          <div
            className="dn-base-ui-data-table-body"
            data-dn-empty={!scroll && isEmpty ? "" : undefined}
            ref={bodyRef}
          >
            {scroll ? (
              <ScrollArea
                orientation="both"
                scrollbarVisibility={scrollbarVisibility}
                className="dn-base-ui-data-table-scroll"
                data-dn-empty={isEmpty ? "" : undefined}
              >
                {tableContent}
              </ScrollArea>
            ) : (
              tableContent
            )}
          </div>
          {showPagination && (
            <div className="dn-base-ui-data-table-pagination" ref={footerRef}>
              <Pagination
                size={size}
                appearance="ghost"
                emphasis="tertiary"
                page={currentPage}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
