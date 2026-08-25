# Close

## Intended use

Standard close or dismiss actions.

## Implementation details

- Close provides a standard action for dismissing a surrounding UI surface.
- It is a square Button with `radius="full"` by default; use its inherited `radius` prop for a different shared radius utility value.
- Its square hit target remains locked to the current Density size inside flex and grid parents.
