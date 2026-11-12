# Table

## Intended use

Structured tabular data.

## Implementation details

- Table renders `columns` and `rows` data as a native table, and is `size`-aware with header text one step down from body text. Its own ScrollArea scrolls overflowing columns horizontally and rows vertically when the table's height is constrained. The header stays visible vertically and follows the same horizontal scroll as the rows. Constrain the table itself or its flex or grid allocation to use the sticky header instead of relying on an ancestor scroll area.
- Set `scroll={false}` when a surrounding container should scroll the whole table. The table uses normal header positioning and participates in the surrounding scroll with its rows.
- Optional `emphasis` accepts primary, secondary, and tertiary for body text and icons; omit it to preserve inherited presentation. Headers keep their secondary text, and cell content can override its own emphasis.
- `padding` controls only the outer wrapper and defaults to `false`.
- `cellPadding` controls header and body-cell insets with `none`, `xs`, `sm`, `md`, `lg`, or `xl`, defaulting to `md`. Its size-aware scale matches Tree row padding and stays separate from outer padding.
- Rows keep accepting React nodes; `{ content, padding: false }` makes an individual body cell flush. A cell with `padding: true` or no override uses the table’s chosen inset.
- Name the native table with `aria-label` or link it to a visible heading with `aria-labelledby`. Set `rowHeader` on a column to render its body cells as native row headers while keeping body-cell typography.
- Use `getRowProps` to attach attributes and handlers to native body rows. The callback receives the row and index and its returned props take precedence over generated attributes.
- `dividers`, `zebra`, and `hover` are opt-in; zebra rows use a distinct theme fill chosen for their containing surface.
- Use the optional active-row callback to mark the item currently being viewed. The native row exposes its current state to assistive technology and uses a theme fill that stays visible through hover and zebra striping. Explicit semantic row and cell colors keep their priority.
- `border` defaults to `"none"` and accepts `"border"` for the shared layout-safe outline.
- Visual debug mode colors table text and existing rules and outlines red.

## Data tables

- Public DataTable adds headless TanStack sorting, pagination, and optional controlled selection while sharing Table’s visual foundation. Row dividers are enabled by default and can be turned off; simple Table keeps dividers opt-in.
- Columns separate raw accessors from rich rendered cells. Accessor columns sort on header click by default, with the entire header cell as the hover and click target; custom action-only columns do not sort. Row identities come from the caller and remain stable through sorting and pagination.
- Selection belongs to the caller. Only checkbox cells select rows; the header selects every supplied record across pages. Partial selection has a mixed checkbox. Callers own selected counts, bulk actions, and eligibility rules. Unloaded server records are outside this selection model.
- DataTable supports the same active-row treatment. The callback receives the original record, so its current state follows the record through sorting and pagination and stays independent of checkbox selection.
- Pagination defaults to `auto` and appears when the rows need more than one page. Use `always` to show controls for a single nonempty page or `never` to put all rows in the scroll area. DataTable fits fixed-height rows to the available body space, with a fallback of 25 rows when it cannot measure the space. An explicit page size overrides fitting. Place it in a bounded, shrinkable container for automatic sizing and scrolling.
- DataTable pagination buttons use ghost appearance and tertiary emphasis.
- Column headers stay visible while overflowing content scrolls in ScrollArea; pagination stays centered below the viewport. Uniform row height combines a size-derived content budget with the actual cell-padding scale and theme padding factor. Increasing cell padding expands every row without reducing its content space or changing typography and control sizes; smaller padding reduces row height. The content viewport reserves the collapsed divider, and only content exceeding its size-derived budget is clipped.
- Loading retains column headers and native table structure with cell Skeletons and an accessible status announcement. Row dividers appear once the content loads, if enabled. Empty datasets keep headers and center the shared EmptyState in the remaining allocated table area. An error replaces all table content, including headers and pagination, with the standalone ErrorState presentation.
- Both table components support semantic row and cell colors. Explicit cell colors override their row; diagnostic backgrounds and text stay visible during hover and zebra striping. Simple Table accepts row colors through its callback and cell colors through cell descriptors.
- DataTable row activation is optional. With a row callback, native table rows are keyboard focusable and Enter or Space invokes the same callback as an ordinary row click. Hover and keyboard focus cover the whole row while preserving semantic colors. Checkbox selection, nested controls, and portaled actions retain their own interaction and do not activate the row.

## TODO

### Later

- Allow a table to keep its own scroll area while its headers scroll with its rows.
- Add column and cell emphasis to Table and DataTable so callers can set text hierarchy without wrapping each cell’s content.
- Support variable-height rows in automatic page fitting.
- Add a prop to customize DataTable pagination emphasis.
