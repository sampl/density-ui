# Command

## Intended use

Searchable command palettes for quick actions.

## Implementation details

- Command is a controlled dialog overlay that accepts an optional consumer-owned trigger, so it also supports application-level keyboard shortcuts without generated trigger markup.
- The popup stays anchored near the upper viewport while its result list scrolls within a bottom-aware height limit.
- It filters grouped action items by label and keywords, uses `ListItem` anatomy with Base UI combobox semantics, and closes before running an enabled action.
- Group labels and shortcuts are display-only; command actions remain one keyboard-navigable control per row.
- Debug mode highlights group labels, group dividers, and the empty results message in red.
