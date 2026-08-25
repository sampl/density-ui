# Table

## Intended use

Structured tabular data.

## Implementation details

- Table renders `columns` and `rows` data as a native table, always wraps it in a horizontal `ScrollArea`, and is `size`-aware with header text one step down from body text.
- `padding` controls the wrapper inset and defaults to `"none"`. Rows keep accepting React nodes; use `{ content, padding }` for a body cell with its own Density padding, which otherwise defaults to `"md"`.
- `dividers`, `zebra`, and `hover` are opt-in; zebra rows use the depth adjacent to their containing surface, stepping shallower from depth 7.
- `border` defaults to `"none"` and accepts `"border"` for the shared layout-safe outline.
