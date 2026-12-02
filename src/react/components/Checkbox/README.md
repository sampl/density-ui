# Checkbox

## Intended use

Independent multi-select choices.

## Implementation details

- Spacing between the control and its text follows size and the theme padding factor.

- Titles and optional subtitles use the Core title pair. Text stacks vertically by default with compact line heights and a 1px gap; `textOrientation="horizontal"` aligns it side by side on the baseline. Supporting text wraps at a smaller size and lower contrast. The entire text remains clickable.

- Checkbox uses private control anatomy styles; its control uses the theme item fill in unchecked, checked, and indeterminate states, keeps a stable size, and allows the selected checkmark to overflow it, and keyboard focus adds a focus ring.
- Visual debug mode outlines the checkbox box and colors its checkmark and inline label red.
- `title` is inline clickable control text; `label` remains the separate outer field label. Icon-only checkboxes can omit the title and supply an accessible name.

- Indeterminate checkboxes expose the mixed state and show a dash for partial selections.
