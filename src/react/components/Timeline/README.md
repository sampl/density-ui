# Timeline

## Intended use

Ordered events and activity history.

## Implementation details

- Title and optional subtitle use the shared Core title pair. `textOrientation` defaults to `vertical`; set it to `horizontal` for baseline-aligned text. Collection layout, slots, and interactive behavior remain separate.

- Timeline renders ordered item data with title, optional subtitle, optional metadata, optional semantic `color`, and optional start/end slots.
- Subtitle text stays on one line and truncates with an ellipsis when it runs out of space.
- An item's `childrenStart` replaces its default size-aware `Indicator`; set `showHairline` to connect markers vertically.
- Markers are vertically centered on the event's first title line, including when the event has a subtitle line.
- On neutral items, standalone SVG icons that follow the text color use one lower neutral contrast step in either slot. On status items, the marker keeps its neutral secondary foreground and trailing icons follow the status foreground.
- Visual debug mode colors event text, markers, and connecting lines red.

## TODO

### Later

- Add an opt-in `wrapSubtitle` option so long subtitles can wrap. Keep single-line truncation as the default.
