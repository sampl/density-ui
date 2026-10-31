# Select

## Intended use

Single selection from a fixed list.

## Implementation details

- Select keeps the shared low-emphasis disclosure chevron at the trigger's trailing edge.
- Its `padding` controls only the portalled option-list surface; the trigger keeps its intrinsic ListItem inset.
- Pass a flat item list or labeled groups containing item lists. Group headings label accessible option groups; selection, disabled options, keyboard navigation, and form values continue to use the individual options.
- Group headings use a small secondary Label, with their inset aligned to the options.
