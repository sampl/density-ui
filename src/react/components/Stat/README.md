# Stat

## Intended use

Compact labeled metrics.

## Implementation details

- Stat labels use secondary label color, while values and units use the Stat emphasis and optional semantic `color`.
- Horizontal stats leave more space between the label and value than between the value and unit.
- Supported emphasis values are `primary` and `secondary`; supported color values are `destructive`, `warning`, and `success`.
- Numeric values are rounded to integers and can count up from zero over 0.75 seconds with `animate`. Animation is off by default and replays only on mount or `animationKey` changes, not value updates; string values stay static for formatted values.
- The value uses the base typeface by default; set `monospace` for monospaced tabular digits.
- Visual debug mode colors values and units red, including metrics with a status color.
