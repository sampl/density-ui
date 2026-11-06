# Table

## Intended use

Structured tabular data.

## Implementation details

- Table renders `columns` and `rows` data as a native table, always wraps it in a horizontal `ScrollArea`, and is `size`-aware with header text one step down from body text.
- Optional `emphasis` accepts `ghost-primary`, `ghost-secondary`, and `ghost-tertiary` for body text and icons; omit it to preserve inherited presentation. Headers keep their secondary text, and cell content can override its own emphasis.
- `padding` controls only the outer wrapper and defaults to `false`.
- `cellPadding` controls header and body-cell insets with `none`, `xs`, `sm`, `md`, `lg`, or `xl`, defaulting to `md`. Its size-aware scale matches Tree row padding and stays separate from outer padding.
- Rows keep accepting React nodes; `{ content, padding: false }` makes an individual body cell flush. A cell with `padding: true` or no override uses the table’s chosen inset.
- `dividers`, `zebra`, and `hover` are opt-in; zebra rows use the depth adjacent to their containing surface, stepping shallower from depth 7.
- `border` defaults to `"none"` and accepts `"border"` for the shared layout-safe outline.
- Visual debug mode colors table text and existing rules and outlines red.
