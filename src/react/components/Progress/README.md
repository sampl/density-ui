# Progress

## Intended use

Progress toward a known completion value.

## Implementation details

- Size controls text and spacing. Track thickness is independent: small, medium, and large are 2px, 4px, and 6px, defaulting to small.

- Progress shares its color recipe with Slider, meters, and Spinner: an item-colored track and primary, secondary, or tertiary foreground fill.
- Emphasis follows the surrounding scope unless set explicitly and defaults to primary without a scope.
- Debug mode colors the label, value, and fill red and outlines the track in red.
