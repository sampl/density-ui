# Tabs

## Intended use

Selectable sections and document navigation.

## Implementation details

- Tabs is the controlled tab primitive for selectable sections and document navigation.
- Its items have optional panels, optional `childrenStart` and `childrenEnd` slots around each label, and optional `dismissable` Close x controls that report their id through `onItemDismiss`; dismissable labels inherit their shared clickable color. It accepts horizontal or vertical orientation, typed `depth`, `gap`, `padding`, `size`, emphasis, and `tabStyle`: `button`, `block`, or `underline`. `padding` controls only the tab-list wrapper, not individual tabs.
- The selected block tab receives Tabs' depth, which defaults to `1`, so it can join the matching surface without giving inactive tabs a surface.
- Use `value` and `onValueChange`, and omit item content for document navigation.
