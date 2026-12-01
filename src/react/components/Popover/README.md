# Popover

## Intended use

Anchored overlay content.

## Implementation details

- The popup fades and subtly scales from its anchor over 140ms on entry and 100ms on exit. Reduced motion and immediate transitions are instant.
- Popover uses `Heading` for its accessible title and subtitle without adding padding inside its component-owned overlay surface.
- A Density Button trigger keeps native button keyboard behavior.
- Set `depth` to choose a Density surface from `-2` to `2` for the popup and its arrow. Dimensional themes apply the surface gradient and edge shadows while retaining the popup elevation. The arrow uses the matching solid backing color.
- Visual debug mode colors the popup outline and text red.
- Set `dismissable` to add a Close x without changing its existing close action.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.

## TODO

### Later

- Define a controlled, trigger-free Popover anchoring contract, then remove its trigger props without losing accessible positioning.

### Maybe

- Expose `textOrientation` for the embedded Heading title and subtitle, keeping vertical text as the default.
