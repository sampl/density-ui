# RadioCards

## Intended use

- Single-select choices presented as cards with rich content.
- See the package [README](../../../../README.md) for shared component conventions.

## Behavior

- Each item accepts rich non-interactive content as its label and supports accessible names and descriptions independently of that content.
- The entire card is clickable and keyboard focusable. Arrow keys move through item order and skip disabled cards. Space selects the focused card. Indicators are hidden by default and can be shown for the whole group.
- Size and gap inherit the current Density scope. Depth sets each card's themed surface. Selected cards retain their surface under a translucent highlight, and keyboard focus has a separate perimeter ring.
- Cards fill equal-width columns and equal-height rows, across then down in item order. Rows defaults to one, with columns calculated from the item count. Invalid row counts use one row.
- Controlled values, disabled selections, field labels, hints, errors, native form submission, and read-only state follow the radio group behavior. Shared disabled and read-only states apply to every card.
- Debug mode colors card content, indicators, and outlines red.

## TODO

### Later

- Support explicit column counts and responsive grid arrangements.
