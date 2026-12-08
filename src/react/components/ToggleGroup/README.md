# ToggleGroup

## Intended use

Groups of related toggle controls.

## Implementation details

- ToggleGroup takes items with a value, label, optional disabled state, and optional accessible label for icon-only content. Base UI composition stays private.
- Selection uses an array for both single and multiple selection. Single selection permits clearing the selected item.
- Size applies to the group. Buttons can set their own emphasis or use the group emphasis. Size and emphasis inherit the surrounding scope when omitted. An explicit appearance applies to every button in that group.
- Use square buttons for groups of icon-only controls that need equal width and height.
- A padding-free View follows the group's orientation. Outline buttons overlap by 1px to share their border; filled and ghost buttons retain a 1px gap. The existing outer-corner treatment is retained.
