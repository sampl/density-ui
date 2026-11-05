# Legend

## Intended use

Chart series keys and other compact color-label mappings.

## Implementation details

- Legend renders decorative Indicators beside item titles and optional subtitles.
- Markers support semantic status colors and chart-series colors, including positive, negative, and neutral chart colors.
- `legendStyle` defaults to `swatch`; set it to `dot` for circular markers.
- Horizontal legends wrap; use `orientation="vertical"` for a stacked list.
