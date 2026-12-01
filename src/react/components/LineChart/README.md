# LineChart

## Intended use

Trends across continuous or ordered data.

## Implementation details

- LineChart accepts data objects rather than SVG children, requires `aria-label`, supports a zero-baseline or padded data-range y-axis (`spark` always uses the data range), and uses responsive SVG/D3 internals that measure before paint to avoid resize flashes, accept `padding`, and default to a dotted grid on both axes with a shared pixel-spacing tick budget.
- Its `color` accepts the chart visualization palette and shared Density colors.
- Set `animate` to draw its line from start to end; it defaults to `false`. The scrubber follows the tip of the line as it draws.
- On plot hover, the scrubber dot snaps to the data point nearest the pointer horizontally. It rests on the last point otherwise. It scales with the chart and defaults on for full charts and off for sparklines. Set `scrubber` to override either default.
- Tooltips show the same nearest point on plot hover or the focused point on keyboard focus. Set `tooltip={false}` to hide them independently of the scrubber.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.

## TODO

### Later

- Combine `AreaChart`, `BarChart`, `Histogram`, `LineChart`, `PieChart`, and `ScatterPlot` into one `Chart` component.
- Fade on charts.
- Charts render nothing but a loading spinner until client JS measures their real width; pages that never hydrate (e.g. static SSR-only previews) show that spinner indefinitely instead of a chart. Address this.

### Maybe

- Auto-add legends in charts?
- Maybe use Recharts for now?
