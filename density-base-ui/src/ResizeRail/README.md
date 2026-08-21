# ResizeRail

## Intended use

Static resize affordance between adjacent panels.

## Implementation details

- ResizeRail defaults to a vertical rail for side-by-side panels; use `orientation="horizontal"` between stacked panels.
- Its zero-size wrapper holds a 3px target that straddles the panel boundary and shows a border-colored background only while hovered.
- It is decorative and does not resize panels, receive focus, or provide keyboard interaction until it is integrated with a panel-resizing primitive.
