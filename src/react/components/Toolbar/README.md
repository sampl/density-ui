# Toolbar

## Intended use

Compact horizontal or vertical action bars.

## Implementation details

- Toolbar is implemented with [View](../View/README.md). It defaults to horizontal layout, inherited size and depth, padding enabled, and no border.
- The border prop supports the same full outline and logical edges as View.
- Start, middle, and end slots have dedicated grid tracks in either orientation, so an empty side leaves the middle slot in its track.
- Toolbar does not manage item selection, keyboard navigation, or responsive behavior; callers provide any required semantics, state, buttons, or links.

## TODO

### Later

- Below a conservative tablet-sized breakpoint, keep the start, middle, and end groups in order on one unwrapped row in a single horizontal scroll area. Start with a fixed breakpoint and leave its exact value open. Consider scrolling each group independently only if a single scroll area proves unsuitable.
- Verify that every control is reachable by keyboard and scrolls into view when focused. Once implemented, use the shared behavior in Election Night to replace its custom responsive overrides.
