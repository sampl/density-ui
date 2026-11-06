# Button

## Intended use

Actions, commands, and selectable controls.

## Implementation details

- Button uses the root `md` size context unless an ancestor supplies a size scope.
- It applies `data-dn-clickable` for coordinated interactive states.
- `showChevron` defaults to `false`; enable it for a decorative downward chevron after the content. Working square buttons keep their spinner-only appearance. The chevron uses the step-down foreground, or the control foreground for primary and disabled buttons.
- Disabled buttons retain their disabled colors on hover, press, and focus and use a disabled cursor. Focusable disabled buttons retain the keyboard focus indicator.
- Set `working` while an action is running to disable the button and show a spinner before its content. The spinner inherits the button size and uses tertiary emphasis; the button keeps its configured appearance. Square and circular icon buttons show only the spinner while retaining their shape and accessible name.
- For custom elements with `working` or `showChevron`, supply an empty `render` element and put the label in Button children.
- Its controlled `selected` prop applies each emphasis's persistent selected state, separately from pointer active and keyboard focus states.
- Set `color` to `destructive`, `warning`, or `success` for semantic action color.
- `radius` defaults to `"sm"`; use `"full"` for pill and circular controls.
- `ghost-secondary` and `ghost-tertiary` provide less prominent resting actions while retaining `ghost-primary` interaction treatment.
