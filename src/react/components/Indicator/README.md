# Indicator

## Intended use

Decorative color markers.

## Implementation details

- Indicator renders a size-aware decorative color marker.
- Set `indicatorStyle` to `dot` (default) or `swatch`; swatches are larger rounded squares.
- Neutral markers use the theme’s item color by default; markers in a Density color scope keep that color.
- Set `color` to a shared Density color, including named red, yellow, green, blue, and purple or a semantic status color.
- Visual debug mode colors dots and swatches red.
