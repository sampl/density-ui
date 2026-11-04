# CheckboxGroup

## Intended use

Groups of related multi-select choices.

## Implementation details

- CheckboxGroup accepts `size` for the option size and uses private control anatomy styles.
- Enable `card` to give each option its own padded surface. This also applies to Checkbox children supplied directly to the group.
- Disabled options keep their checked state visible and cannot be toggled.
- Visual debug mode colors option labels and card outlines red.
