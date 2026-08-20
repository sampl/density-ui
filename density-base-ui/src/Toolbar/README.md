# Toolbar

## Intended use

Compact horizontal or vertical action bars.

## Implementation details

Toolbar uses a native `div` with start, middle, and end child slots in horizontal or vertical layouts. It defaults to `orientation="horizontal"`, `depth="1"`, `size="md"`, and `padding="md"`. Toolbar does not manage item selection, keyboard navigation, or responsive behavior; callers provide any required semantics, state, buttons, or links.

