# ToggleGroup

## Intended use

Groups of related toggle controls.

## Implementation details

- ToggleGroup takes items with a value, label, optional disabled state, and optional accessible label for icon-only content. Base UI composition stays private.
- Selection uses an array for both single and multiple selection. Single selection permits clearing the selected item.
- Size applies to the group; emphasis applies to every button. Both inherit the surrounding scope when omitted.
- A padding-free View separates buttons with a 1px gap and follows the group's orientation. The existing outer-corner treatment is retained.
