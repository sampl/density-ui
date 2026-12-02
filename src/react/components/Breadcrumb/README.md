# Breadcrumb

Navigation trail rendered from an ordered list of labels, links, or custom controls.

## Implementation details

- Supports the full Density size scale for labels and spacing.
- Compact gaps between items follow the size and theme padding factor. Leading icons retain their size-derived spacing.
- Inherits the surrounding size when omitted; the root size is medium.
- Use emphasis to control the text contrast. The default is primary.
- Earlier items use the theme's step-down text color, and separators use its tertiary text color. The current page keeps the trail's text color.
- Links underline on hover.
- Items can include a decorative leading icon before their label, with spacing that follows the breadcrumb size. The label remains the accessible name, including for linked items.
- Use `separator="slash"` for a slash between items. Chevrons are the default and retain their fixed size across the scale.
- Use the content slot to render a control directly inside an item. The control provides its own accessible name.
- Set `aria-label` to name the trail when it describes a specific context or appears alongside another breadcrumb.
- Labels stay on one line and truncate with an ellipsis when space is limited.
- Visual debug mode colors the breadcrumb labels and separators red.
