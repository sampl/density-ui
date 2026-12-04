# Table

## Intended use

Structured tabular data.

## Implementation details

- Table renders `columns` and `rows` data as a native table, and is `size`-aware with header text one step down from body text. Its own ScrollArea scrolls overflowing columns horizontally and rows vertically when the table's height is constrained. The header stays visible vertically and follows the same horizontal scroll as the rows. Constrain the table itself or its flex or grid allocation to use the sticky header instead of relying on an ancestor scroll area.
- Set `scroll={false}` when a surrounding container should scroll the whole table. The table uses normal header positioning and participates in the surrounding scroll with its rows.
- Optional `emphasis` accepts primary, secondary, and tertiary for body text and icons; omit it to preserve inherited presentation. Headers keep their secondary text, and cell content can override its own emphasis.
- `padding` accepts `none`, `sm`, `md`, or `lg` and defaults to `md`. It scales size-derived cell insets and, with a border, the outer inset. Borderless tables have no outer inset. DataTable pagination uses the same scale.
- Table cells and sortable headers share inset lengths; DataTable row sizing includes those same vertical insets so padding changes preserve the content budget.
- `verticalAlign` accepts `top`, `middle`, or `bottom` for headers and cells. Table defaults to `top`. Omitted DataTable alignment preserves centered fixed-height content and selection controls, with top-aligned native headers and centered sortable labels. Set `middle` explicitly for uniform centering. Alignment stays local to each table, including nested tables.
- Rows keep accepting React nodes; cell descriptors may override `padding` with the same four values. Omitted cell padding uses the table’s inset. Nested components retain their own padding defaults.
- Name the native table with `aria-label` or link it to a visible heading with `aria-labelledby`. Set `rowHeader` on a column to render its body cells as native row headers while keeping body-cell typography.
- Both tables support `onRowClick` for row activation. It makes native body rows focusable so Enter, Space, and clicks on ordinary row content invoke the callback. Nested controls, portaled actions, and DataTable selection keep their own interaction.
- Use `onRowHover` to receive the row when the pointer enters and `undefined` when it leaves. Keyboard focus is independent. DataTable supplies the original record for both callbacks.
- `dividers`, `zebra`, and `hover` are opt-in; zebra rows use a distinct theme fill chosen for their containing surface.
- Row hover uses the shared translucent surface overlay, matching default List rows and Accordion headings while keeping the surrounding surface visible underneath.
- Use the optional active-row callback to mark the item currently being viewed. The native row exposes its current state to assistive technology and uses a theme fill that stays visible through hover and zebra striping. Explicit semantic row and cell colors keep their priority.
- `border` defaults to `"none"` and accepts `"border"` for the shared layout-safe outline.
- `radius` defaults to `"sm"` with a border and `"none"` without a border. It accepts `"none"` and the shared `2xs`–`3xl` corner sizes; fully rounded corners are not supported. An explicit radius overrides the border-dependent default.
- Visual debug mode colors table text and existing rules and outlines red.

## Data tables

- Public DataTable adds headless TanStack sorting, pagination, and optional controlled selection while sharing Table’s visual foundation. Row dividers are enabled by default and can be turned off; simple Table keeps dividers opt-in.
- Columns separate raw accessors from rich rendered cells. Accessor columns sort on header click by default, with the entire header cell as the hover and click target; custom action-only columns do not sort. Row identities come from the caller and remain stable through sorting and pagination.
- Supply child records for nested rows with caller-controlled expansion. IDs must be unique across the whole hierarchy. The table owns indentation and disclosure controls in the first column, or a chosen column, and sorts siblings within each parent. Collapsing a folder retains descendant expansion and selection.
- Nested selection remains independent: selecting a parent does not select its children. The header selects all supplied records, including collapsed descendants. Pagination counts visible expanded rows, so a branch may span pages. Use scroll-only mode to keep the hierarchy together.
- Selection belongs to the caller. Only checkbox cells select rows; the header selects every supplied record across pages. Partial selection has a mixed checkbox. Callers own selected counts, bulk actions, and eligibility rules. Unloaded server records are outside this selection model.
- DataTable aligns selection checkboxes, sortable header content, and fixed-height cell content with `verticalAlign`. Row heights and clipping budgets remain unchanged.
- DataTable supports the same active-row treatment. The callback receives the original record, so its current state follows the record through sorting and pagination and stays independent of checkbox selection.
- Pagination defaults to `auto` and appears when the rows need more than one page. Use `always` to show controls for a single nonempty page or `never` to display every row. DataTable fits fixed-height rows to the available body space when internal scrolling is enabled. It uses 25 rows per page when it cannot measure the space or internal scrolling is disabled. An explicit page size overrides fitting.
- DataTable pagination buttons use ghost appearance and tertiary emphasis.
- By default, the DataTable scrolls in a bounded container with sticky column headers and pagination below the viewport. Set `scroll={false}` so the headers, rows, and pagination scroll together in a surrounding container.
- Uniform row height combines a size-derived content budget with the actual cell-padding scale and theme padding factor. Increasing cell padding expands every row without reducing its content space or changing typography and control sizes; smaller padding reduces row height. The content viewport reserves the collapsed divider, and only content exceeding its size-derived budget is clipped.
- Loading retains column headers and native table structure with cell Skeletons and an accessible status announcement. Row dividers appear once the content loads, if enabled. Empty datasets keep headers and center the shared EmptyState in the remaining allocated table area. An error replaces all table content, including headers and pagination, with the standalone ErrorState presentation.
- Both table components support semantic row and cell colors. Explicit cell colors override their row; diagnostic backgrounds and text stay visible during hover and zebra striping. Simple Table accepts row colors through its callback and cell colors through cell descriptors.

## TODO

### Later

- Allow a table to keep its own scroll area while its headers scroll with its rows.
- Add column and cell emphasis to Table and DataTable so callers can set text hierarchy without wrapping each cell’s content.
- Support variable-height rows in automatic page fitting.
- Add a prop to customize DataTable pagination emphasis.
- Add row-highlighting parity with List’s emphasis-driven hover for selection states in Table and DataTable, coordinating shared row-highlighting styling with Core.
