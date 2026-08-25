# BarChart

## Intended use

Categorical value comparisons.

## Implementation details

- BarChart accepts data objects rather than SVG children, requires `aria-label`, and uses responsive SVG/D3 internals that measure before paint to avoid resize flashes, accept `padding`, and default to a dotted grid on both axes with a shared pixel-spacing tick budget.
- Its `color` prop uses the chart visualization palette, not the component status palette.
- Set `animate` to reveal bars from the bottom; it defaults to `false`.
- Set `showXAxisLabels={false}` for dense categorical series when bar focus and hover reveal individual labels.
