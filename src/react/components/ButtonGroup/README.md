# ButtonGroup

## Intended use

Visually grouped related buttons.

## Implementation details

- ButtonGroup uses a native `div` because Base UI does not provide a button group primitive.
- Adjacent buttons have a 1px gap. Two outline buttons overlap by 1px to share a border, whether their emphasis is inherited or set on the buttons.
- Set `color` to `destructive`, `warning`, or `success` to give every direct clickable item the same semantic action color, or set `color` on an individual `Button`.
