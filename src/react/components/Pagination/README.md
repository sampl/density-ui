# Pagination

Full-width, controlled navigation for a known, finite page count, with text, numbered, or dot presentation and optional first/last controls.

Pagination inherits the nearest size scope for its status typography, spacing, and buttons. Its optional `size` prop sets an explicit scope for the full navigation control.

## Implementation details

- Choose appearance separately from emphasis.

- `paginationStyle` accepts `textLabel` (the default), `numberList`, and `dots`. The former `showNumbers` prop is removed.
- Dots show up to ten consecutive pages, with four before and five after the current page where possible, clamped at the ends. Smaller outer dots indicate more pages beyond the visible range. Every visible dot is a button with an accessible page label. Dot centers stay 16px apart while button height follows the current size; navigation arrows retain their normal spacing.
- `arrowStyle` accepts `prevNext` (the default), `prevNextFirstLast`, and `none`, independently of the page presentation. The former `showFirstLast` prop is removed.
- Explicit emphasis applies to every navigation and page button. Without it, navigation and inactive page buttons remain subdued, and the current page uses primary ghost emphasis.
- Navigation chevrons use the control foreground for primary and disabled buttons, and the step-down foreground otherwise.
- The current numbered page or dot remains selected, disabled, and identified as the current page for assistive technology.
- Visual debug mode colors the page status, ellipses, and dots red, including when Pagination inherits its size.
