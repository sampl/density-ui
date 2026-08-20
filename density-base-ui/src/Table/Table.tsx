import * as React from "react";
import type { DensityBorder, DensitySize } from "density-css/contract";
import {
  ScrollArea,
  type ScrollAreaScrollbarVisibility,
} from "../ScrollArea/ScrollArea";
import "./Table.css";

export type TableSize = DensitySize;
export type TableScrollbarVisibility = ScrollAreaScrollbarVisibility;

export type TableColumn = {
  key: string;
  header: React.ReactNode;
};

export type TableRow = Record<string, React.ReactNode>;

export type TableProps = {
  columns: TableColumn[];
  rows: TableRow[];
  size?: TableSize;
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
          data-dn-dividers={dividers ? "" : undefined}
          data-dn-zebra={zebra ? "" : undefined}
          data-dn-row-hover={hover ? "" : undefined}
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
              <tr key={rowIndex}>
                {columns.map((column) => (
                  <td key={column.key}>{row[column.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollArea>
    </div>
  );
}

Table.displayName = "Table";
