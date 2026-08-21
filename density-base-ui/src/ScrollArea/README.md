# ScrollArea

`scrollAnchor="bottom"` starts at the latest content and follows later content while the user remains at the bottom. `showReturnToBottom` adds a return action after the user scrolls away.

## Intended use

Scrollable content with compact scrollbars.

## Implementation details

- ScrollArea uses transparent tracks and compact, low-contrast thumbs around overflowing content.
- `scrollbarVisibility` defaults to `hover`, which reveals scrubbers during hover, scrolling, or keyboard focus; set it to `always` for persistent scrubbers.
