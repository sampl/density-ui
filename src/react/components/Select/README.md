# Select

## Intended use

Single selection from a fixed list.

## Implementation details

- Options take a title and optional subtitle. `textOrientation` defaults to vertical and can align option titles and subtitles horizontally on their baselines. The closed trigger shows only the selected title and keeps its existing layout; field and option-group labels remain separate.

- Choose appearance separately from emphasis.
- Give a standalone Select an accessible name with `aria-label` when there is no visible label.

- The popup fades and subtly scales from its anchor over 140ms on entry and 100ms on exit. Reduced motion and immediate transitions are instant.
- The built-in disclosure chevron sits at the trigger’s trailing edge and uses one lower neutral contrast step. Primary and disabled triggers use their control foreground for the chevron.
- Use `childrenStart` to place a logo or icon before the value in the trigger. Decorative content should be hidden from assistive technology.
- Set `childrenStart` on an item to show a decorative icon before that option’s title in the popup and whenever it is selected. Keep the option’s name in its title.
- `showChevron` defaults to `true`; set it to `false` to remove the trailing indicator and its space, including a custom `icon`.
- Debug mode highlights the built-in chevron in red.
- Empty values use the theme placeholder color without changing the leading content or chevron. Debug mode highlights the placeholder in red.
- The popup aligns with the trigger’s leading edge. It opens below the trigger and can flip above it when space is limited. Long lists scroll within the available space.
- The trigger and popup list use size-derived spacing, with a compact inset around the list.
- Pass a flat item list or labeled groups containing item lists. Group headings label accessible option groups; selection, disabled options, keyboard navigation, and form values continue to use the individual options.
- Group headings use a small secondary Text, with their inset aligned to the options. Group-heading padding follows the size and theme padding factor, matching the options.
