# Toolbar

## Intended use

Compact horizontal or vertical action bars.

## Implementation details

- Toolbar uses a native `div` with start, middle, and end child slots in horizontal or vertical layouts.
- It defaults to `orientation="horizontal"`, inherited size, local padding, and `border="none"`; use `padding={false}` for a flush toolbar and `border="border"` for the shared layout-safe outline.
- Toolbar does not create a depth or surface scope unless callers pass `depth`, so its contents inherit the parent color and surface context by default.
- Toolbar does not manage item selection, keyboard navigation, or responsive behavior; callers provide any required semantics, state, buttons, or links.
