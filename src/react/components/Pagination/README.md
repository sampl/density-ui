# Pagination

Full-width, controlled navigation for a known, finite page count, with optional page numbers and first/last controls.

Pagination inherits the nearest size scope for its status typography, spacing, and buttons. Its optional `size` prop sets an explicit scope for the full navigation control.

## Implementation details

- Explicit emphasis applies to every navigation and page button. Without it, navigation and inactive page buttons remain subdued, and the current page uses primary ghost emphasis.
- The current numbered page remains selected, disabled, and identified as the current page for assistive technology.
- Visual debug mode colors the page status and ellipses red, including when Pagination inherits its size.
