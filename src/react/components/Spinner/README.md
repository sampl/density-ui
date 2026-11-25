# Spinner

## Intended use

Indeterminate loading status.

## Implementation details

- Spinner renders a size-aware progress indicator with an optional visible status label.
- Spinner shares its color recipe with Progress, Slider, and meters: an item-colored ring track and primary, secondary, or tertiary foreground arc.
- Emphasis follows the surrounding scope unless set explicitly and defaults to primary without a scope.
- The optional label remains secondary by default; explicit emphasis applies its foreground tier to the label too.
- Debug mode highlights the ring and status label in red.
