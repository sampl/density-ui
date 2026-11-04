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
- Rows use the shared ghost clickable treatment: transparent unless an item supplies `depth`, surface-hover on hover, and the translucent surface-selected overlay when selected.
- Nested groups indent their children, and `showChildHairline` adds a hairline beside each group. Debug mode highlights the hairlines in red.
- Optional `childrenStart` and `childrenEnd` content keeps embedded controls from activating the row.
- Standalone SVG icons that follow the text color use the same lower contrast as the chevron in either slot.
- Consumers such as the IDE own file and folder icon choices.
