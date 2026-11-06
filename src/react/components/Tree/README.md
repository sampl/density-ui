# Tree

## Intended use

Controlled nested hierarchical navigation and selection.

## Implementation details

- Tree is a controlled accessible nested tree built with React Aria Components.
- `selectedId` and `expandedIds` are independent controlled state.
- Clicking a branch row selects it and toggles its expansion, while its default start-positioned chevron toggles only expansion.
- Branch items show their chevron at the start by default and can move it to the end.
- Set `chevronPosition` to `none` on each branch or leaf that should omit the leading chevron space. Branches retain an accessible expansion control. Leaves keep the leading alignment spacer by default.
- Visible chevrons use size-aware alignment at their selected control edge.
- `emphasis` applies the shared clickable treatment to every row and defaults to `"ghost-primary"`; all six standard emphases are supported. The default rows are transparent unless an item supplies `depth`, use surface-hover on hover, and retain the translucent surface-selected overlay when selected.
- Primary rows use their contrasting control foreground for icons and keep a solid selected surface so their inverse text stays legible.
- Nested groups indent their children, and `showChildHairline` adds a hairline beside each group. Debug mode highlights the hairlines in red.
- `rowPadding` controls each row's inner inset and defaults to `"md"`; `"none"`, `"xs"`, `"sm"`, `"md"`, `"lg"`, and `"xl"` share Table's cell-padding scale, separate from outer component padding. Insets follow component size and the theme padding factor; indentation and child guides follow the chosen inset.
- `rowStyle` overrides the built-in row styles, and an item's `style` takes precedence over `rowStyle`.
- Optional `childrenStart` and `childrenEnd` content keeps embedded controls from activating the row.
- Standalone SVG icons that follow the text color use the same lower contrast as the chevron in either slot.
- Consumers such as the IDE own file and folder icon choices.
