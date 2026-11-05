# Tabs

## Intended use

Selectable sections and document navigation.

## Implementation details

- Tabs is the controlled tab primitive for selectable sections and document navigation.
- Its items have optional panels, optional `childrenStart` and `childrenEnd` slots around each label, and optional `dismissable` Close x controls that report their id through `onItemDismiss`; dismissable labels inherit their shared clickable color. It accepts horizontal or vertical orientation, typed `depth`, `gap`, `padding`, `size`, emphasis, and `tabStyle`: `button`, `block`, or `underline`. `padding` controls only the tab-list wrapper, not individual tabs.
- The selected block tab receives Tabs' depth, which defaults to `1`, so it can join the matching surface without giving inactive tabs a surface.
- Tab close buttons use secondary ghost emphasis.
- Tab labels align to the start in every style and follow the writing direction.
- Standalone SVG icons that follow the text color use one lower neutral contrast step in either slot. Disabled tabs and primary button-style tabs use the control foreground for their icons.
- Use `value` and `onValueChange`, and omit item content for document navigation.
- Use `scrollable` to let the tab list scroll in its orientation while keeping panels outside the scroll area. Constrain the available width for horizontal tabs or the height for vertical tabs.
- Visual debug mode colors the selected underline red.

## TODO

### Later

- Make overflow scrolling automatic when the tab list runs out of space. Preserve existing tab sizing and keyboard navigation.
