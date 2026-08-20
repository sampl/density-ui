# Button

## Intended use

Actions, commands, and selectable controls.

## Implementation details

Button uses the root `md` presentation context unless an ancestor supplies a size scope. Its controlled `selected` prop applies each emphasis's persistent selected state, separately from pointer active and keyboard focus states. `radius` defaults to `"sm"`; use `"full"` for pill and circular controls. `ghost-secondary` and `ghost-tertiary` provide less prominent resting actions while retaining `ghost-primary` interaction treatment.
