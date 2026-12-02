# Command

## Intended use

Searchable command palettes for quick actions.

## Implementation details

- Gaps within each result group follow size and the theme padding factor, independently of the local padding value.

- Action items take a title and optional subtitle. `textOrientation` defaults to vertical and can align item text horizontally on their baselines. Text pairs affect popup rows only; caller-owned triggers and group headings keep their existing presentation.

- The popup fades and subtly scales over 180ms on entry and 120ms on exit, with a matching backdrop fade. Reduced motion is instant. Filtering updates the open palette without replaying its entry.
- The viewport backdrop uses the theme’s modal backdrop color. Set `backdrop={false}` to hide it while keeping modal behavior. Empty search results use tertiary text.
- Command is a controlled dialog overlay that accepts an optional consumer-owned trigger, so it also supports application-level keyboard shortcuts without generated trigger markup.
- The popup stays anchored near the upper viewport while its result list scrolls within a bottom-aware height limit.
- The search input uses filled primary styling with a `3xl` gap before the results.
- The popup uses the same outer padding as Dialog and defaults to `md`; `none` makes the outer surface flush. Search text, group headings, and result content keep their aligned inner insets at every padding value.
- It filters grouped action items by title and keywords, uses the shared list row layout with Base UI combobox semantics, and closes before running an enabled action.
- Group labels and shortcuts are display-only; command actions remain one keyboard-navigable control per row.
- Debug mode highlights group labels, group dividers, and the empty results message in red.
- Items support leading and trailing presentation content and inherit the palette size. Keep slots display-only so each action remains one keyboard-navigable control.
- Explicit start/end slots take precedence over the existing icon/shortcut aliases; explicit null hides an alias.
- Command, DropdownMenu, and ContextMenu keep matching row anatomy, slot APIs, semantic colors, sizing, and pointer/keyboard highlights through Density styling; their overlay behavior remains separate.
- See `../DropdownMenu/README.md` for trigger-opened menus and `../ContextMenu/README.md` for contextual actions. See `../../../../README.md` for package guidance.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.
