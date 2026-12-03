# Tree

## Intended use

Controlled nested hierarchical navigation and selection.

## Implementation details

- Tree is a controlled accessible nested tree built with React Aria Components.
- `selectedId` and `expandedIds` are independent controlled state.
- Use `activeId` for the current or open item. Its row uses the shared selected surface and a stronger label. Selection stays controlled by `selectedId`, and keyboard focus uses the row outline.
- Clicking a branch row selects it and toggles its expansion, while its default start-positioned chevron toggles only expansion.
- Branch items show their chevron at the start by default and can move it to the end.
- Set `chevronPosition` to `none` on each branch or leaf that should omit the leading chevron space. Branches retain an accessible expansion control. Leaves keep the leading alignment spacer by default.
- Visible chevrons use size-aware alignment at their selected control edge.
- Set `emphasis` to change foreground strength across all rows. Rows default to primary emphasis, stay transparent unless an item supplies `depth`, use surface-hover on hover, and retain the translucent surface-selected overlay when selected.
- Nested groups indent their children, and `showChildHairline` adds continuous guides centered beneath the parent chevrons. Guides span the row borders so adjacent segments meet. Debug mode highlights the hairlines in red.
- `padding` controls row insets with `none`, `sm`, `md`, or `lg`. It defaults to `md` and scales with each row’s size and the theme padding factor. Hierarchy indentation stays independent; child guides remain aligned with the inset.
- `rowStyle` overrides the built-in row styles, and an item's `style` takes precedence over `rowStyle`.
- Optional `childrenStart` and `childrenEnd` content keeps embedded controls from activating the row.
- Standalone SVG icons that follow the text color use the same lower contrast as the chevron in either slot.
- Consumers such as the IDE own file and folder icon choices.

## TODO

### Later

- Add an indent prop for tree padding.
- Support Tree gaps and child hairlines simultaneously.

### Maybe

- Standardize Accordion and Tree interaction presentations with Navigation, List, and Button.
- Consider making Tree chevrons opt-in by default.
