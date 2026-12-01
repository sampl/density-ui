# PieChart

## Intended use

Part-to-whole data charts.

## Implementation details

- PieChart accepts data objects rather than SVG children, requires `aria-label`, measures its frame before paint to preserve circular geometry and avoid resize flashes, fills its available SVG frame, separates slices with a 1px background-revealing gap, accepts `padding` as outer frame spacing (except in spark mode), and uses responsive SVG/D3 internals.
- It cycles the five categorical chart colors, starting again at the first color for the sixth category.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.
