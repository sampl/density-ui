# Drawer

## Intended use

Responsive side or bottom-sheet panels.

## Implementation details

Drawer uses `Heading` for its accessible title, subtitle, and optional header slots, and uses `presentation="overlay"` and `padding="xl"` for popup surfaces by default. It is right-sided on desktop and becomes a bottom drawer below `768px`; a visible mobile handle is its only swipe-dismiss surface.

