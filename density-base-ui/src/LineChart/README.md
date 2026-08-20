# LineChart

## Intended use

Trends across continuous or ordered data.

## Implementation details

LineChart accepts data objects rather than SVG children, requires `aria-label`, supports a zero-baseline or padded data-range y-axis (`spark` always uses the data range), and uses responsive SVG/D3 internals that measure before paint to avoid resize flashes, accept `padding`, and default to a dotted grid on both axes with a shared pixel-spacing tick budget. Set `animate` to draw its line from start to end; it defaults to `false`.

