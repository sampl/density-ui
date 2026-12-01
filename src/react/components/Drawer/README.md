# Drawer

## Intended use

Responsive side or bottom-sheet panels.

## Implementation details

- Each action accepts appearance separately from emphasis.
- Drawer triggers can use a Density Button with either a native button or a custom element. Both support keyboard activation.

- The drawer slides from its screen edge with a matching backdrop fade: 200ms on entry and 150ms on exit. Dragging follows the pointer directly; reduced motion is instant.
- The theme controls the backdrop color. Density Modern dark uses a 55% black overlay.
- Drawer uses `Heading` for its accessible title, subtitle, and optional header slots without adding padding inside the popup.
- Its popup owns the overlay surface anatomy and uses local padding; use `padding="none"` for a flush surface.
- Set `dismissable` to add a Close x.
- Actions can set `color` to `destructive`, `warning`, or `success`.
- It is right-sided on desktop and becomes a bottom drawer below `768px`; a visible mobile handle is its only swipe-dismiss surface.
- Visual debug mode colors the popup outline, text, and mobile handle red.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.

## TODO

### Later

- Restore Drawer depth only when its popup surface visibly respects it.

### Maybe

- Expose `textOrientation` for the embedded Heading title and subtitle, keeping vertical text as the default.
- Allow drawer dragging from anywhere in the drawer?
- Add configurable Drawer sides after the responsive right-side desktop and bottom-sheet mobile behavior has been validated in product use?
