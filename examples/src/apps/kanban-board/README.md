# Kanban board

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
- A public engineering workspace with 63 sample issues from four projects, including 24 completed issues.
- The sidebar uses a raised surface and the same logo as the Design editor, above grouped vertical Navigation menus and footer actions. Small text stays at the same size while larger item padding adds breathing room; Board is the fixed active destination.
- The secondary-emphasis breadcrumb and Share, Export, and More actions sit above the header divider.
- View layout keeps the actions and board totals at the trailing edge when their rows wrap.
- Below it, the project, issue type, priority, and assignee filters share an inset surface with the cycle and issue totals and all four workflow columns.
- Columns have no vertical dividers and scroll their card stacks independently. Surface-matched fades mark hidden cards above or below, and hidden columns at either side of the board.
- The workflow board uses standard Density padding around its minimum-width columns. The cycle badge uses tertiary outline styling.
- Custom column tracks intentionally preserve readable card widths while the board scrolls horizontally; keep them until View supports the same track sizing.
- Cards show monospaced issue IDs, high-priority warnings, issue types, assignee avatars, discussion counts, and story points.
- Column footers total issues and points.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **Kanban board**: Sidebar width, board tracks, scroll bounds, and compact icon sizing.
