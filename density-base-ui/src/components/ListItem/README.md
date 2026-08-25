# ListItem

## Intended use

Full-width rows in lists, menus, and navigations.

## Implementation details

- ListItem is the shared full-width row primitive for button-like list rows, menus, navigations, select targets, and combobox targets. Accordion headers and tree rows own their distinct anatomy while using the same clickable styling contract.
- It always renders the outer control with `data-dn-clickable` and `data-dn-emphasis="ghost-primary"`, while title and subtitle use component-local typography for predictable sizing and truncation.
- The subtitle renders one size smaller than the ListItem size, clamped at `2xs`; use `as` when a Base UI primitive needs ListItem anatomy without losing its accessibility behavior.
