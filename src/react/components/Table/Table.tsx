import * as React from "react";
import type {
  DensityBorder,
  DensityColor,
  DensityEmphasis,
  DensityPadding,
  DensityRowPadding,
  DensitySize,
} from "../../../core/index";
import {
  ScrollArea,
  type ScrollAreaScrollbarVisibility,
} from "../ScrollArea/ScrollArea";
import { getRowPaddingStyle } from "../../shared/rowPadding";
import "./Table.css";

export type TableSize = DensitySize;
export type TableEmphasis = DensityEmphasis;
export type TablePadding = DensityPadding;
export type TableCellPadding = DensityRowPadding;
export type TableScrollbarVisibility = ScrollAreaScrollbarVisibility;

export type TableColumn = {
  key: string;
  header: React.ReactNode;
  rowHeader?: boolean;
};

export type TableCellItem = {
  content: React.ReactNode;
  color?: DensityColor;
  padding?: TablePadding;
  cellPadding?: TablePadding;
};

export type TableCell = React.ReactNode | TableCellItem;

export type TableRow = Record<string, TableCell>;

export type TableRowProps = Omit<
  React.HTMLAttributes<HTMLTableRowElement>,
  "children" | "dangerouslySetInnerHTML"
> & {
  [attribute: `data-${string}`]: string | number | boolean | undefined;
};

export type TableProps = {
  "aria-label"?: string;
  "aria-labelledby"?: string;
  columns: TableColumn[];
  rows: TableRow[];
  getRowColor?: (row: TableRow, index: number) => DensityColor | undefined;
  getRowProps?: (row: TableRow, index: number) => TableRowProps | undefined;
  isRowActive?: (row: TableRow, index: number) => boolean;
  size?: TableSize;
  emphasis?: TableEmphasis;
  padding?: TablePadding;
  cellPadding?: TableCellPadding;
  dividers?: boolean;
  zebra?: boolean;
  hover?: boolean;
  border?: DensityBorder;
  scroll?: boolean;
  scrollbarVisibility?: TableScrollbarVisibility;
  className?: string;
  style?: React.CSSProperties;
};

export function Table({
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  columns,
  rows,
  getRowColor,
  getRowProps,
  isRowActive,
  size,
  emphasis,
  padding = false,
  cellPadding = "md",
  dividers = false,
  zebra = false,
  hover = false,
  border = "none",
  scroll = true,
  scrollbarVisibility = "hover",
  className,
  style,
}: TableProps) {
  const wrapperClassNames = ["dn-base-ui-table-wrapper"];
  if (className) {
    wrapperClassNames.push(className);
  }

  const table = (
    <table
      className="dn-base-ui-table"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      data-dn-size={size}
      data-dn-emphasis={emphasis}
      data-dn-dividers={dividers ? "" : undefined}
      data-dn-zebra={zebra ? "" : undefined}
      data-dn-row-hover={hover ? "" : undefined}
      data-dn-cell-padding={cellPadding}
      style={getRowPaddingStyle(cellPadding)}
    >
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.key} scope="col">
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          // No row id in this pass (sorting and selection are deferred), so
          // array index is a stable-enough React key.
          <tr
            aria-current={isRowActive?.(row, rowIndex) || undefined}
            data-dn-color={getRowColor?.(row, rowIndex)}
            {...getRowProps?.(row, rowIndex)}
            key={rowIndex}
          >
            {columns.map((column) => {
              const cell = row[column.key];
              const cellItem = asTableCellItem(cell);
              const Cell = column.rowHeader ? "th" : "td";

              return (
                <Cell
                  key={column.key}
                  scope={column.rowHeader ? "row" : undefined}
                  data-dn-color={cellItem.color}
                  data-dn-padding={
                    cellItem.padding === false ? "false" : undefined
                  }
                >
                  {cellItem.content}
                </Cell>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <div
      className={wrapperClassNames.join(" ")}
      data-dn-border={border}
      data-dn-padding={padding ? undefined : "false"}
      data-dn-radius="sm"
      data-dn-table-scroll={scroll ? undefined : "false"}
      style={style}
    >
      {scroll ? (
        <ScrollArea
          orientation="both"
          scrollbarVisibility={scrollbarVisibility}
        >
          {table}
        </ScrollArea>
      ) : (
        table
      )}
    </div>
  );
}

Table.displayName = "Table";

function isTableCellItem(cell: TableCell): cell is TableCellItem {
  return (
    typeof cell === "object" &&
    cell !== null &&
    !React.isValidElement(cell) &&
    "content" in cell
  );
}

function asTableCellItem(cell: TableCell): TableCellItem {
  return isTableCellItem(cell) ? cell : { content: cell };
}
