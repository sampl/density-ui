# Switch

## Intended use

On/off settings and preferences.

## Implementation details

- Switch uses private control anatomy styles; `label` is the outer field label, and `children` is inline clickable control text.
- Its track and thumb respond to `emphasis` and `size`; omitted emphasis uses a neutral filled track, while `outline` uses a bordered track.
- Debug mode highlights the label, track, and thumb in red.
- Rounding defaults to full. The track uses the selected radius, and the thumb scales proportionally.
