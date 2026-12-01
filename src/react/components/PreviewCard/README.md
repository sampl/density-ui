# PreviewCard

## Intended use

Hover or focus previews of related content.

## Implementation details

- The popup fades and subtly scales from its anchor over 140ms on entry and 100ms on exit. Reduced motion and immediate transitions are instant. Existing hover delays are preserved.
- PreviewCard uses `Heading` for its optional title and subtitle without adding padding inside a hover or focus card surface.
- Set `depth` to choose a Density surface from `-2` to `2` for the popup and its arrow. Dimensional themes apply the surface gradient and edge shadows while retaining the popup elevation. The arrow uses the matching solid backing color.
- Visual debug mode colors the popup outline and text red.
- Set `dismissable` to add a Close x and handle dismissal with `onDismiss`.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.

## TODO

### Later

- Define a controlled, trigger-free PreviewCard anchoring contract, then remove its trigger props without losing accessible positioning.
