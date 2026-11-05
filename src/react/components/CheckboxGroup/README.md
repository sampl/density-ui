# CheckboxGroup

## Intended use

Groups of related multi-select choices.

## Implementation details

- Optional subtitles wrap below the main text and use ListItem’s smaller, lower-contrast styling. The entire text remains clickable.

- CheckboxGroup accepts `size` for the option size and uses private control anatomy styles.
- Use CheckboxCards for options displayed as cards.
- Disabled options keep their checked state visible and cannot be toggled.
- Visual debug mode colors option labels red.
