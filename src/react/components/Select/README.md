# Select

## Intended use

Single selection from a fixed list.

## Implementation details

- The built-in disclosure chevron sits at the trigger’s trailing edge and uses one lower neutral contrast step. Primary and disabled triggers use their control foreground for the chevron.
- Its trigger and popup list retain their intrinsic, size-derived spacing.
- Pass a flat item list or labeled groups containing item lists. Group headings label accessible option groups; selection, disabled options, keyboard navigation, and form values continue to use the individual options.
- Group headings use a small secondary Label, with their inset aligned to the options.
