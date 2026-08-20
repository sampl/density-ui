# Table

## Intended use

Structured tabular data.

## Implementation details

Table renders `columns` and `rows` data as a native table, always wraps it in a horizontal `ScrollArea`, and is `size`-aware with header text one step down from body text. `dividers`, `zebra`, and `hover` are opt-in; `border` defaults to `"none"` and accepts `"border"` for the shared layout-safe outline.
