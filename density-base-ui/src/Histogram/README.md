# Histogram

## Intended use

Distribution charts for numeric values.

## Implementation details

- Histogram accepts numeric values, requires `aria-label`, and uses responsive SVG/D3 internals that measure before paint to avoid resize flashes, accept `padding`, and default to a dotted grid on both axes with a shared pixel-spacing tick budget.
- Its `color` prop uses the chart visualization palette, not the component status palette.
- Set `animate` to reveal bars from the bottom; it defaults to `false`.
