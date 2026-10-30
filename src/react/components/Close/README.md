# Close

## Intended use

Standard close or dismiss actions.

## Implementation details

- Close provides a standard action for dismissing a surrounding UI surface.
- It is a square Button with `radius="full"` by default; use its `radius` prop for a different shared radius utility value.
- Its locally owned `size` prop creates a `data-dn-size` scope only when supplied; otherwise it consumes the nearest light-DOM size scope.
- Its square hit target remains locked to the current Density size inside flex and grid parents.
