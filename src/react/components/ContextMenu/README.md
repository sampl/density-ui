# ContextMenu

## Intended use

Right-click and long-press action menus.

## Implementation details

- ContextMenu composes Base UI's right-click and long-press menu behavior with Density item styling and a component-owned popup surface.
- Its consumer-owned trigger must forward its ref and every received prop to the interactive DOM root so Base UI can attach its interaction handlers.
- Items use `ghost-primary` emphasis for now; expose menu-item emphasis only when callers need hierarchy choices.
- Items can set `color` to `destructive`, `warning`, or `success`.
- Debug mode highlights menu separators in red.
