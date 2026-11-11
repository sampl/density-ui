# Timeline

## Intended use

Ordered events and activity history.

## Implementation details

- Timeline renders ordered item data with title, optional detail, optional metadata, optional semantic `color`, and optional start/end slots.
- Detail text stays on one line and truncates with an ellipsis when it runs out of space.
- An item's `childrenStart` replaces its default size-aware `Indicator`; set `showHairline` to connect markers vertically.
- Markers are vertically centered on the event's first title line, including when the event has a detail line.
- On neutral items, standalone SVG icons that follow the text color use one lower neutral contrast step in either slot. On status items, the marker keeps its neutral secondary foreground and trailing icons follow the status foreground.
- Visual debug mode colors event text, markers, and connecting lines red.

## TODO

### Later

- Add an opt-in `wrapDetail` option so long details can wrap. Keep single-line truncation as the default.
