# Radio

## Intended use

Compatibility alias for radio-group selection.

## Implementation details

- Radio remains available as a compatibility alias for `RadioGroup` while owning the same public Density props.
- Its locally owned `size` prop creates a `data-dn-size` scope only when supplied; otherwise it consumes the nearest light-DOM size scope.
