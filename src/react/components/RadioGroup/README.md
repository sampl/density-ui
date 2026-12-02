# RadioGroup

## Intended use

Single-select choices from a related set.

## Implementation details

- Spacing between each option control and its text follows size and the theme padding factor.

- Items take a `title` and optional `subtitle`; `label` remains the separate group field label. Text orientation is independent of field orientation.

- Titles and optional subtitles use the Core title pair. Text stacks vertically by default with compact line heights and a 1px gap; `textOrientation="horizontal"` aligns it side by side on the baseline. Supporting text wraps at a smaller size and lower contrast. The entire text remains clickable.

- RadioGroup accepts `size` for the option size and uses private control anatomy styles; its circle uses the theme item fill in unchecked and checked states, keeps a stable size, and allows its selected dot to overflow it, and keyboard focus adds a focus ring.
- Use RadioCards for options displayed as cards.
- Disabled options keep their selected state visible and cannot be chosen through pointer or keyboard input.
- Visual debug mode colors option labels, selected dots, and control outlines red.
