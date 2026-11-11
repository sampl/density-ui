# RadioGroup

## Intended use

Single-select choices from a related set.

## Implementation details

- Optional subtitles wrap below the main text and use the same smaller, lower-contrast styling as List subtitles. The entire text remains clickable.

- RadioGroup accepts `size` for the option size and uses private control anatomy styles; its low-contrast filled control keeps a stable size while its selected dot can overflow it, and keyboard focus adds a focus ring.
- Use RadioCards for options displayed as cards.
- Disabled options keep their selected state visible and cannot be chosen through pointer or keyboard input.
- Visual debug mode colors option labels, selected dots, and control outlines red.
