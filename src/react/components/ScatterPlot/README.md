# ScatterPlot

## Intended use

Relationships between paired numeric values.

## Implementation details

- ScatterPlot accepts data objects rather than SVG children, requires `aria-label`, supports a zero-baseline or padded data-range y-axis (`spark` always uses the data range), and uses responsive SVG/D3 internals that measure before paint to avoid resize flashes, accept `padding`, and default to a dotted grid on both axes with a shared pixel-spacing tick budget.
- Its `color` prop uses the chart visualization palette, not the component status palette.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.

## TODO

### Later

- Combine `AreaChart`, `BarChart`, `Histogram`, `LineChart`, `PieChart`, and `ScatterPlot` into one `Chart` component.
- Fade on charts.
- Charts render nothing but a loading spinner until client JS measures their real width; pages that never hydrate (e.g. static SSR-only previews) show that spinner indefinitely instead of a chart. Address this.

### Maybe

- Auto-add legends in charts?
- Maybe use Recharts for now?
