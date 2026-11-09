# Breadcrumb

Navigation trail rendered from an ordered list of label and link items.

## Implementation details

- Supports the full Density size scale for labels and spacing.
- Inherits the surrounding size when omitted; the root size is medium.
- Use emphasis to control the text contrast. The default is primary.
- Earlier items use the theme's step-down text color. The current page keeps the trail's text color.
- Links underline on hover.
- Items can include a decorative leading icon before their label, with spacing that follows the breadcrumb size. The label remains the accessible name, including for linked items.
- Chevron separators retain their fixed size across the scale.
- Labels stay on one line and truncate with an ellipsis when space is limited.
- Visual debug mode colors the breadcrumb labels and separators red.
