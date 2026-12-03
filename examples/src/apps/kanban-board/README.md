# Kanban board

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
- A public engineering workspace with 63 sample issues from four projects, including 24 completed issues.
- The sidebar uses the same logo as the Design editor, above grouped navigation and footer actions.
- The breadcrumb and Share, Export, and More actions sit above the header divider.
- View layout keeps the actions and board totals at the trailing edge when their rows wrap.
- Below it, the project, issue type, priority, and assignee filters share an inset surface with the cycle and issue totals and all four workflow columns.
- Vertical dividers separate the columns, which scroll their card stacks independently.
- The workflow board uses standard Density padding around its minimum-width columns.
- Custom column tracks intentionally preserve readable card widths and one-pixel dividers while the board scrolls horizontally; keep them until View supports the same track sizing.
- Cards show monospaced issue IDs, high-priority warnings, issue types, assignee avatars, discussion counts, and story points.
- Column footers total issues and points.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **Kanban board**: Sidebar width, board tracks, scroll bounds, and compact icon sizing.
