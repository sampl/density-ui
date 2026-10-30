# Table

## Intended use

Structured tabular data.

## Implementation details

- Table renders `columns` and `rows` data as a native table, always wraps it in a horizontal `ScrollArea`, and is `size`-aware with header text one step down from body text.
- `padding` controls only the outer wrapper and defaults to `false`; `cellPadding` independently controls the header and body-cell insets and defaults to `true`. Rows keep accepting React nodes; `{ content, padding: false }` makes an individual body cell flush.
- `dividers`, `zebra`, and `hover` are opt-in; zebra rows use the depth adjacent to their containing surface, stepping shallower from depth 7.
- `border` defaults to `"none"` and accepts `"border"` for the shared layout-safe outline.
