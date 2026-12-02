# Combobox

## Intended use

Filterable selection from a list.

## Implementation details

- Popup and option-list gaps follow size and the theme padding factor.

- Options take a title and optional subtitle. `textOrientation` defaults to vertical and can align popup text pairs horizontally on their baselines. Filtering and the input value use the title, while selection callbacks retain the original option object. Field labels remain separate.

- The popup fades and subtly scales from its anchor over 140ms on entry and 100ms on exit. Reduced motion and immediate transitions are instant. Filtering updates the open popup without replaying its entry.
- Combobox uses its text input as the only open and filter control; it has no separate dropdown button.
- Its appearance and emphasis apply only to the input, while its popup always uses overlay presentation.
- Its input and popup list retain their intrinsic, size-derived spacing.
- Empty results use tertiary text emphasis.
- Debug mode highlights the empty results message in red.
