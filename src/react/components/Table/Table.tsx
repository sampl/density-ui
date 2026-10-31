import * as React from "react";
import type {
  DensityBorder,
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import {
  ScrollArea,
  type ScrollAreaScrollbarVisibility,
} from "../ScrollArea/ScrollArea";
import "./Table.css";

export type TableSize = DensitySize;
export type TableEmphasis = Extract<
  DensityEmphasis,
  "ghost-primary" | "ghost-secondary" | "ghost-tertiary"
>;
export type TablePadding = DensityPadding;
export type TableScrollbarVisibility = ScrollAreaScrollbarVisibility;

export type TableColumn = {
  key: string;
  header: React.ReactNode;
};

export type TableCellItem = {
  content: React.ReactNode;
  padding?: TablePadding;
  cellPadding?: TablePadding;
};

export type TableCell = React.ReactNode | TableCellItem;

export type TableRow = Record<string, TableCell>;

export type TableProps = {
  columns: TableColumn[];
  rows: TableRow[];
  size?: TableSize;
  emphasis?: TableEmphasis;
  padding?: TablePadding;
  cellPadding?: TablePadding;
  dividers?: boolean;
  zebra?: boolean;
  hover?: boolean;
  border?: DensityBorder;
  scrollbarVisibility?: TableScrollbarVisibility;
  className?: string;
  style?: React.CSSProperties;
};

export function Table({
  columns,
  rows,
  size,
  emphasis,
  padding = false,
  cellPadding = true,
  dividers = false,
  zebra = false,
  hover = false,
  border = "none",
  scrollbarVisibility = "hover",
  className,
  style,
}: TableProps) {
  const wrapperClassNames = ["dn-base-ui-table-wrapper"];
  if (className) {
    wrapperClassNames.push(className);
  }

  return (
    <div
      className={wrapperClassNames.join(" ")}
      data-dn-border={border}
      data-dn-padding={padding ? undefined : "false"}
      data-dn-radius="sm"
      style={style}
    >
      <ScrollArea
        orientation="horizontal"
        scrollbarVisibility={scrollbarVisibility}
      >
        <table
          className="dn-base-ui-table"
          data-dn-size={size}
          data-dn-emphasis={emphasis}
          data-dn-dividers={dividers ? "" : undefined}
          data-dn-zebra={zebra ? "" : undefined}
          data-dn-row-hover={hover ? "" : undefined}
        >
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  data-dn-padding={cellPadding ? undefined : "false"}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              // No row id in this pass (sorting and selection are deferred), so
              // array index is a stable-enough React key.
              <tr key={rowIndex}>
                {columns.map((column) => {
                  const cell = row[column.key];
                  const cellItem = asTableCellItem(cell);

                  return (
                    <td
                      key={column.key}
                      data-dn-padding={
                        cellItem.padding === false || !cellPadding
                          ? "false"
                          : undefined
                      }
                    >
                      {cellItem.content}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollArea>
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
