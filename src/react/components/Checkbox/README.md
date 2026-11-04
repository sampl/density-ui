# Checkbox

## Intended use

Independent multi-select choices.

## Implementation details

- Checkbox uses private control anatomy styles; its low-contrast filled control keeps a stable size while the selected checkmark can overflow it, and keyboard focus adds a focus ring.
- Visual debug mode outlines the checkbox box and colors its checkmark.
- `label` is the outer field label, and `children` is inline clickable control text.
