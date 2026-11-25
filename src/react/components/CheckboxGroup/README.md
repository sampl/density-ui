# CheckboxGroup

## Intended use

Groups of related multi-select choices.

## Implementation details

- Items take a `title` and optional `subtitle`; `label` remains the separate group field label. Text orientation is independent of field orientation.

- Titles and optional subtitles use the Core title pair. Text stacks vertically by default with compact line heights and a 1px gap; `textOrientation="horizontal"` aligns it side by side on the baseline. Supporting text wraps at a smaller size and lower contrast. The entire text remains clickable.

- CheckboxGroup accepts `size` for the option size and uses private control anatomy styles.
- Use CheckboxCards for options displayed as cards.
- Disabled options keep their checked state visible and cannot be toggled.
- Visual debug mode colors option labels red.
