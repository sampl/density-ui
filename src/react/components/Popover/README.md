# Popover

## Intended use

Anchored overlay content.

## Implementation details

- The popup fades and subtly scales from its anchor over 140ms on entry and 100ms on exit. Reduced motion and immediate transitions are instant.
- Popover uses `Heading` for its accessible title and subtitle without adding padding inside its component-owned overlay surface.
- A Density Button trigger keeps native button keyboard behavior.
- Set `depth` to choose a Density surface from `-2` to `2` for the popup and its arrow.
- Visual debug mode colors the popup outline and text red.
- Set `dismissable` to add a Close x without changing its existing close action.

## TODO

### Maybe

- Expose `textOrientation` for the embedded Heading title and subtitle, keeping vertical text as the default.
