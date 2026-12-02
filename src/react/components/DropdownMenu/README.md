# DropdownMenu

## Intended use

- Triggered action menus with optional links, separators, and nested submenus.
- See the repository [README](../../../../README.md) for Density's architecture and development workflow.

## Implementation details

- Gaps between popup rows follow size and the theme padding factor, independently of the local padding value.

- Action items take a title and optional subtitle. `textOrientation` defaults to vertical and can align item text horizontally on their baselines. Text pairs affect popup rows only; caller-owned triggers and group headings keep their existing presentation.

- Menus and submenus fade and subtly scale from their anchor over 140ms on entry and 100ms on exit. Reduced motion and immediate transitions are instant.
- Base UI owns opening, dismissal, focus, typeahead, native links, and submenu navigation. Each item uses the shared list row layout.
- The consumer-owned trigger must forward its ref and every received prop to its interactive DOM root.
- For a leading icon on a Density Button trigger, put the icon before the label in the Button's children.
- Items accept leading and trailing display content. Submenus retain trailing content beside their built-in disclosure chevron.
- Items use fixed ghost appearance and primary emphasis and support destructive, warning, and success colors. Disabled actions and submenu triggers remain unavailable; links retain native navigation semantics.
- Size, depth, and padding apply to every popup, including submenus. Explicit size applies across portals; trigger ancestor sizing does not cross that boundary.
- Placement defaults below the trigger, aligned to its start edge, with zero offsets. Submenus open toward the inline end, aligned to the start. Base UI may adjust placement to avoid collisions.
- Links close the menu on activation. Action handlers use the same click convention as ContextMenu. Set an item's text value when its displayed content does not provide a suitable typeahead label.
- Keep row geometry, slot APIs, semantic colors, keyboard highlighting, and Density CSS attributes consistent with ContextMenu and Command. Their menu behavior remains independently implemented.
- Debug mode highlights separators and submenu chevrons in red.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.

## TODO

### Later

- Add checkbox and radio menu items when selection controls are needed.
