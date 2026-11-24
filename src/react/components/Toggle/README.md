# Toggle

## Intended use

A pressable control for an on/off or selected state.

## Implementation details

- Toggle is a pressable control with a controlled selected state and clickable interaction styling.
- Set `appearance` to `filled`, `outline`, or `ghost` to choose the treatment independently of emphasis. Toggle inherits its emphasis from the nearest scope or defaults to secondary.
- Set `square` for icon-only controls. Padded squares use the current Density control height; unpadded squares fit their content. Square controls keep their corner radius and resist flex stretching or shrinking. Omit `square` or set it to `false` to preserve ordinary toggle sizing.
