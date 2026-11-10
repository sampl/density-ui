# ScrollArea

`scrollAnchor="bottom"` starts at the latest content and follows later content while the user remains at the bottom. `showReturnToBottom` adds a return action after the user scrolls away.

## Intended use

Scrollable content with compact scrollbars.

- Constrain the root's height for vertical scrolling and width for horizontal scrolling; content must exceed those bounds to scroll. Flex and grid containers must allow the example to shrink rather than expand to its content.

## Implementation details

- ScrollArea uses transparent tracks and compact, low-contrast thumbs around overflowing content.
- `scrollbarVisibility` defaults to `hover`, which reveals scrollbars during hover, scrolling, or keyboard focus. Use `always` for persistent scrollbars or `none` to omit the tracks while keeping the content scrollable.
- `showFades` opts into short, 24px surface gradients at edges with hidden content along the chosen orientation. Each fade disappears with a brief opacity transition when its end is reached; content that fits has no visible fades. Reduced motion removes the transition.
- Set `fadeDepth` to match the containing Density surface; it defaults to base depth 0. Fades stay fixed above the scrolling content, allow pointer interaction through them, and leave scrollbars and the return action above them.
- Visual debug mode draws a red outline inside each visible scrollbar track.
