# Checkbox

## Intended use

Independent multi-select choices.

## Implementation details

- Optional subtitles wrap below the main text and use the same smaller, lower-contrast styling as List subtitles. The entire text remains clickable.

- Checkbox uses private control anatomy styles; its low-contrast filled control keeps a stable size while the selected checkmark can overflow it, and keyboard focus adds a focus ring.
- Visual debug mode outlines the checkbox box and colors its checkmark and inline label red.
- `label` is the outer field label, and `children` is inline clickable control text.

- Indeterminate checkboxes expose the mixed state and show a dash for partial selections.
