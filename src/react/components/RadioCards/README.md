# RadioCards

## Intended use

- Single-select choices presented as cards with rich content.
- See the package [README](../../../../README.md) for shared component conventions.

## Behavior

- Each item uses either a built-in title with an optional subtitle, or custom non-interactive content. The modes are mutually exclusive; item labels from earlier versions are no longer supported.
- Built-in titles use Text’s title weight and the Core title pair. Text stacks vertically by default with compact line heights and a 1px gap; `textOrientation="horizontal"` aligns it side by side on the baseline. Subtitles wrap at a smaller size and lower contrast. The entire text remains clickable.
- Text orientation applies only to built-in title pairs. Custom content owns its layout and typography, with no automatic title or subtitle treatment. Accessible names and descriptions can be supplied independently of that content.
- The entire card is clickable and keyboard focusable. Arrow keys move through item order and skip disabled cards. Space selects the focused card. Indicators are hidden by default and can be shown for the whole group.
- Size and gap inherit the current Density scope. Depth sets each unselected card's themed surface. Selected cards use the theme's item fill, including when depth is set, with a stable one-pixel accent perimeter. Hover subtly strengthens the unselected border without changing the surface; keyboard focus has a separate one-pixel flush perimeter ring.
- Cards fill equal-width columns and equal-height rows, across then down in item order. Rows defaults to one, with columns calculated from the item count. Invalid row counts use one row.
- Controlled values, disabled selections, field labels, hints, errors, native form submission, and read-only state follow the radio group behavior. Shared disabled and read-only states apply to every card.
- Debug mode colors card content, indicators, and outlines red.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.

## TODO

### Later

- Support explicit column counts and responsive grid arrangements.
