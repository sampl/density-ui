# PieChart

## Intended use

Part-to-whole data charts.

## Implementation details

- PieChart accepts data objects rather than SVG children, requires `aria-label`, measures its frame before paint to preserve circular geometry and avoid resize flashes, fills its available SVG frame, separates slices with a 1px background-revealing gap, accepts `padding` as outer frame spacing (except in spark mode), and uses responsive SVG/D3 internals.
- It cycles the chart visualization palette and does not use the component status palette.
