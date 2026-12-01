# ResizeRail

## Intended use

Static resize affordance between adjacent panels.

## Implementation details

- ResizeRail defaults to a vertical rail for side-by-side panels; use `orientation="horizontal"` between stacked panels.
- Its 1px-wide vertical wrapper has a persistent border-colored background and holds a 3px target that straddles the panel boundary.
- Debug mode highlights the resize target in red in both orientations.
- It is decorative and does not resize panels, receive focus, or provide keyboard interaction until it is integrated with a panel-resizing primitive.

## TODO

### Later

- Show an example with a real library for resizing.
