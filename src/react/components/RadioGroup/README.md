# RadioGroup

## Intended use

Single-select choices from a related set.

## Implementation details

- RadioGroup accepts `size` for the option size and uses private control anatomy styles; its low-contrast filled control keeps a stable size while its selected dot can overflow it, and keyboard focus adds a focus ring.
- Enable `card` to give each option its own padded surface.
- Disabled options keep their selected state visible and cannot be chosen through pointer or keyboard input.
- Visual debug mode colors option labels, selected dots, control outlines, and card outlines red.
