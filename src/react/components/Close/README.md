# Close

## Intended use

Standard close or dismiss actions.

## Implementation details

- Choose appearance separately from emphasis.

- Close provides a standard action for dismissing a surrounding UI surface.
- It is a square Button with `radius="full"` by default; use its `radius` prop for a different shared radius utility value.
- Its locally owned `size` prop creates a `data-dn-size` scope only when supplied; otherwise it consumes the nearest light-DOM size scope.
- Close uses fixed low padding around its icon, between Button’s unpadded and standard square targets. Both the target and icon follow the inherited size; padding is not configurable.

- Secondary and tertiary ghost close actions keep a transparent background and border in every state. Enabled actions use 80% opacity at rest and full opacity on hover or keyboard focus; disabled actions retain their disabled treatment.
