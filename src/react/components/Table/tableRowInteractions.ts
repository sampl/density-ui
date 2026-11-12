import type { HTMLAttributes } from "react";

type TableRowInteractions<Row> = {
  onRowClick?: (row: Row) => void;
  onRowHover?: (row: Row | undefined) => void;
};

// cspell:ignore contenteditable
const nestedControl =
  "button,a,input,select,textarea,[role=button],[role=checkbox],[role=radio],[role=switch],[role=combobox],[role=menuitem],[contenteditable=true],[data-dn-row-action]";

export function getTableRowInteractionProps<Row>(
  row: Row,
  { onRowClick, onRowHover }: TableRowInteractions<Row>,
): HTMLAttributes<HTMLTableRowElement> & { "data-dn-row-interactive"?: "" } {
  return {
    "data-dn-row-interactive": onRowClick ? "" : undefined,
    tabIndex: onRowClick ? 0 : undefined,
    onClick: onRowClick
      ? (event) => {
          // Portals bubble through React even when their DOM lives outside this row.
          const { target, currentTarget } = event;
          if (
            event.defaultPrevented ||
            !(target instanceof Element) ||
            !currentTarget.contains(target) ||
            target.closest(nestedControl)
          )
            return;
          onRowClick(row);
        }
      : undefined,
    onKeyDown: onRowClick
      ? (event) => {
          if (
            event.defaultPrevented ||
            event.target !== event.currentTarget ||
            event.repeat ||
            (event.key !== "Enter" && event.key !== " ")
          )
            return;
          event.preventDefault();
          onRowClick(row);
        }
      : undefined,
    onMouseEnter: onRowHover
      ? (event) => {
          if (event.currentTarget.contains(event.target as Node))
            onRowHover(row);
        }
      : undefined,
    onMouseLeave: onRowHover
      ? (event) => {
          if (event.currentTarget.contains(event.target as Node))
            onRowHover(undefined);
        }
      : undefined,
  };
}
