# ButtonGroup

## Intended use

Visually grouped related buttons.

## Implementation details

- ButtonGroup uses a native `div` because Base UI does not provide a button group primitive.
- Adjacent buttons have a 1px gap. Two outline buttons overlap by 1px to share a border, when both buttons set outline appearance.
- Set `color` to `destructive`, `warning`, or `success` to give every direct clickable item the same semantic action color, or set `color` on an individual `Button`.
