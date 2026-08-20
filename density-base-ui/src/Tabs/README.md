# Tabs

## Intended use

Selectable sections and document navigation.

## Implementation details

Tabs is the controlled tab primitive for selectable sections and document navigation. Its items have optional panels and optional `childrenStart` and `childrenEnd` slots around each label; it accepts horizontal or vertical orientation, typed `depth`, `gap`, `padding`, `size`, emphasis, and `tabStyle`: `button`, `paper`, or `underline`. The selected paper tab receives Tabs' depth, which defaults to `1`, so it can join the matching surface without giving inactive tabs a surface. Use `value` and `onValueChange`, and omit item content for document navigation.
