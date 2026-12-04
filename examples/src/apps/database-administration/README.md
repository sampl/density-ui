# Database administration

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
- A database workspace with an independently scrolling schema tree, saved queries with activity dots, and query rows at depth 2 with subtle outlines, decorative grab handles, and nested AND conditions.
- The icon rail spans the full height and uses Density’s logical edge border.
- Scoped custom-style exceptions retain named shell areas, saved pane bounds, compact query rows and connector guides, and the bounded inspector.
- To its right, the breadcrumb bar runs above the workspace and uses chevrons to separate fixed workspace, database, and environment selectors.
- The selectors show contextual icons in their triggers and menus.
- An account avatar sits at the far right.
- The query builder fits its content, leaving the remaining height for Customers and its centered pagination. Resizing still sets the results height. The query tabs and clause rows share the panel’s left inset while tab labels retain their normal padding. An illustrative three-dot More action stays on the query tab row; Export sits beside the Properties section heading in the row sidebar.
- Customers shows 20 fixed sample rows out of 1,248, with 63 illustrative pages. Its table scrolls within the available results height while the title and pagination remain visible.
- The row details sidebar groups the editable sample customer, activity history, and permissions in an accordion. Properties and History open initially; Permissions starts closed.
- Its wider default sidebar places every field in a two-column grid with labels above the controls.
- The Properties form keeps its padded fields, Cancel, and Save inside its independently scrolling accordion section.
- Save updates the table, and Cancel restores the last saved values.
- History shows five fixed illustrative events for CUS-1042 in northstar_prod; local edits do not create audit records. Permissions is an empty section without invented access rules.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **Database administration**. Shell rail placement, top bar divider and overflow, breadcrumb spacing and workspace columns. Sidebar dimensions and schema-tree padding, main-area surface and rows, query panel and row geometry, nested condition guides, and saved-query activity colors. Results sizing and header padding, single-line table cells, pagination width, and inspector dimensions and clipping.
