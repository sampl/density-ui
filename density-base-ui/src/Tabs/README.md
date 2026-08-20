# Tabs

## Intended use

Selectable sections and document navigation.

## Implementation details

Tabs is the controlled tab primitive for selectable sections and document navigation. Its items have optional panels; it accepts horizontal or vertical orientation, typed `depth`, `gap`, `padding`, `size`, emphasis, and the shared button, physical-tab, or underline-tabs presentations. The selected physical tab receives Tabs' depth, which defaults to `1`, so it can join the matching surface without giving inactive tabs a surface. Use `value` and `onValueChange`, and omit item content for document navigation.
