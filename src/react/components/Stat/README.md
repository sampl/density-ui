# Stat

## Intended use

Compact labeled metrics.

## Implementation details

- Stat labels use secondary label color, while values and units use the Stat emphasis and optional semantic `color`.
- Supported emphasis values are `primary` and `secondary`; supported color values are `destructive`, `warning`, and `success`.
- Numeric values can count up from zero with `animate` and replay when `animationKey` changes; string values stay static for formatted values.
- The value uses the base typeface by default; set `monospace` for monospaced tabular digits.
- Visual debug mode colors values and units red, including metrics with a status color.
