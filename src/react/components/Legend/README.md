# Legend

## Intended use

Chart series keys and other compact color-label mappings.

## Implementation details

- Legend renders decorative Indicators beside item titles and optional subtitles.
- Items render in the supplied order.
- Markers accept named colors, semantic colors, and chart colors, including series slots and positive, negative, and neutral. Markers match chart and meter marks. Themes can override destructive, warning, and success independently of their defaults of red, yellow, and green.
- `legendStyle` defaults to `swatch`; set it to `dot` for circular markers.
- Horizontal legends wrap; use `orientation="vertical"` for a stacked list.

## TODO

### Later

- Explore optional custom ordering when a legend needs a display order independent of the chart or meter. Keep supplied item order as the default.
