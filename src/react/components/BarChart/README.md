# BarChart

## Intended use

Categorical value comparisons.

## Implementation details

- BarChart accepts data objects rather than SVG children, requires `aria-label`, and uses responsive SVG/D3 internals that measure before paint to avoid resize flashes, accept `padding`, and default to a dotted grid on both axes with a shared pixel-spacing tick budget.
- The chart's `color` sets the default, and each datum can override it. Both accept chart palette colors and shared Density colors.
- Set `animate` to reveal bars from the bottom; it defaults to `false`.
- Set `showXAxisLabels={false}` for dense categorical series when bar focus and hover reveal individual labels.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.

## TODO

### Later

- Combine `AreaChart`, `BarChart`, `Histogram`, `LineChart`, `PieChart`, and `ScatterPlot` into one `Chart` component.
- Fade on charts.
- Charts render nothing but a loading spinner until client JS measures their real width; pages that never hydrate (e.g. static SSR-only previews) show that spinner indefinitely instead of a chart. Address this.

### Maybe

- Auto-add legends in charts?
- Maybe use Recharts for now?
