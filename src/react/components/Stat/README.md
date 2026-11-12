# Stat

## Intended use

Compact labeled metrics.

## Implementation details

- Stat labels use secondary label color, while values and units use the Stat emphasis and optional semantic `color`.
- Horizontal stats leave more space between the label and value than between the value and unit.
- Supported emphasis values are `primary` and `secondary`; supported color values are `destructive`, `warning`, and `success`.
- Numeric values are rounded to integers and can count up from zero over 0.75 seconds with `animate`. Animation is off by default and replays only on mount or `animationKey` changes, not value updates; string values stay static for formatted values.
- The value uses tabular digits in the theme's default or monospace font. Set `fontFamily="mono"` to choose monospace, or `fontFamily="default"` to choose the default font. An explicit font family takes precedence over the compatible `monospace` prop.
- Visual debug mode colors values and units red, including metrics with a status color.
