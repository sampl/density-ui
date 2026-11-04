# Skeleton

## Intended use

Loading placeholders for pending content.

## Implementation details

- Skeleton renders a decorative, size-aware loading placeholder.
- It has no children; use it as a self-closing placeholder.
- It fills its available width at control height by default and is static unless callers set `pulse`.
- Visual debug mode outlines the placeholder in red, including when it inherits its size.
