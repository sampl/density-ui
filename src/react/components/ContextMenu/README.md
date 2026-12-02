# ContextMenu

## Intended use

Right-click and long-press action menus.

## Implementation details

- Gaps between popup rows follow size and the theme padding factor, independently of the local padding value.

- Action items take a title and optional subtitle. `textOrientation` defaults to vertical and can align item text horizontally on their baselines. Text pairs affect popup rows only; caller-owned triggers and group headings keep their existing presentation.

- The popup fades and subtly scales from its anchor over 140ms on entry and 100ms on exit. Reduced motion and immediate transitions are instant.
- ContextMenu composes Base UI's right-click and long-press menu behavior with Density item styling and a component-owned popup surface.
- Its consumer-owned trigger must forward its ref and every received prop to the interactive DOM root so Base UI can attach its interaction handlers.
- Items use ghost appearance and primary emphasis for now; expose menu-item emphasis only when callers need hierarchy choices.
- Items can set `color` to `destructive`, `warning`, or `success`.
- Debug mode highlights menu separators in red.
- Items support leading and trailing presentation content and inherit the menu size. Keep slots display-only so each action remains one keyboard-navigable control.
- ContextMenu, DropdownMenu, and Command keep matching row anatomy, slot APIs, semantic colors, sizing, and pointer/keyboard highlights through Density styling; their overlay behavior remains separate.
- See `../DropdownMenu/README.md` for trigger-opened menus and `../Command/README.md` for searchable actions. See `../../../../README.md` for package guidance.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.
