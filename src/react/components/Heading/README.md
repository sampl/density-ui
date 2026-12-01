# Heading

## Intended use

Section, panel, and chart headings.

## Implementation details

- Title and optional subtitle use the shared Core title pair. `textOrientation` defaults to `vertical`; set it to `horizontal` for baseline-aligned text. Collection layout, slots, and interactive behavior remain separate.

- Subtitle text is one neutral contrast step below the title: primary to secondary, secondary to tertiary, and tertiary stays tertiary. Explicit emphasis establishes a new context; omitted emphasis inherits the nearest context.
- Standalone SVG icons that follow the text color use the same contrast step as the subtitle in either slot.
- Visual debug mode colors subtitle text with the debug foreground.

- Heading renders a title, optional subtitle, and optional start and end slots for section and chart headings; its size and emphasis inherit from the nearest presentation scope unless explicitly set. Its local inset defaults to `"md"`; set `padding="none"` for a flush heading without changing descendant controls.
- The title and subtitle fill the available space between optional slots. Omitting a leading icon keeps the title at the start and trailing actions at the opposite edge, without reserving an empty icon slot.
- Shared Core layout controls the row spacing and padding; local styles retain the title, subtitle, and slot anatomy.
