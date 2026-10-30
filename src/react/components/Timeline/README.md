# Timeline

## Intended use

Ordered events and activity history.

## Implementation details

- Timeline renders ordered item data with title, optional detail, optional metadata, optional semantic `color`, and optional start/end slots.
- An item's `childrenStart` replaces its default size-aware `Indicator`; set `showHairline` to connect markers vertically.
