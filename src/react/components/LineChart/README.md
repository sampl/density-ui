# LineChart

## Intended use

Trends across continuous or ordered data.

## Implementation details

- LineChart accepts data objects rather than SVG children, requires `aria-label`, supports a zero-baseline or padded data-range y-axis (`spark` always uses the data range), and uses responsive SVG/D3 internals that measure before paint to avoid resize flashes, accept `padding`, and default to a dotted grid on both axes with a shared pixel-spacing tick budget.
- Its `color` prop uses the chart visualization palette, not the component status palette.
- Set `animate` to draw its line from start to end; it defaults to `false`. The scrubber follows the tip of the line as it draws.
- On plot hover, the scrubber dot snaps to the data point nearest the pointer horizontally. It rests on the last point otherwise. It scales with the chart and defaults on for full charts and off for sparklines. Set `scrubber` to override either default.
- Tooltips show the same nearest point on plot hover or the focused point on keyboard focus. Set `tooltip={false}` to hide them independently of the scrubber.
