# ListItem

## Intended use

Full-width rows in lists, menus, and navigations.

## Implementation details

- Subtitle text is one neutral contrast step below the row emphasis, clamped at tertiary. Disabled titles and subtitles share the disabled foreground. Hover and selected states retain the row's contrast hierarchy.
- Standalone SVG icons that follow the text color use the same lower contrast as the subtitle in either slot, including the disabled foreground on disabled rows.

- ListItem is the shared full-width row primitive for button-like list rows, menus, navigations, select targets, and combobox targets. Accordion headers and tree rows own their distinct anatomy while using the same clickable styling contract.
- It always renders the outer control with `data-dn-clickable` and defaults to `ghost-primary` emphasis, while title and subtitle use component-local typography for predictable sizing and truncation.
- Set `emphasis` to `ghost-primary`, `ghost-secondary`, or `ghost-tertiary` and use `depth` to control the row's surface; depth is unset by default. Explicit props take priority over legacy presentation attributes, which remain supported when the corresponding prop is omitted.
- The subtitle renders one size smaller than the ListItem size, clamped at `2xs`; use `as` when a Base UI primitive needs ListItem anatomy without losing its accessibility behavior.
- Title and subtitle fill the space between optional leading and trailing slots and truncate with an ellipsis when space is limited. Omitting a leading icon leaves no empty slot or extra gap, and trailing content stays aligned to the edge.
