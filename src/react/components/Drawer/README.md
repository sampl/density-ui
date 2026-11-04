# Drawer

## Intended use

Responsive side or bottom-sheet panels.

## Implementation details

- Drawer uses `Heading` for its accessible title, subtitle, and optional header slots without adding padding inside the popup.
- Its popup owns the overlay surface anatomy and has local padding by default; use `padding={false}` for a flush surface.
- Set `dismissable` to add a Close x.
- Actions can set `color` to `destructive`, `warning`, or `success`.
- It is right-sided on desktop and becomes a bottom drawer below `768px`; a visible mobile handle is its only swipe-dismiss surface.
- Visual debug mode colors the popup outline, text, and mobile handle red.
