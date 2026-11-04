# Toolbar

## Intended use

Compact horizontal or vertical action bars.

## Implementation details

- Toolbar is implemented with [View](../View/README.md). It defaults to horizontal layout, inherited size and depth, padding enabled, and no border.
- Start, middle, and end slots have dedicated grid tracks in either orientation, so an empty side leaves the middle slot in its track.
- Toolbar does not manage item selection, keyboard navigation, or responsive behavior; callers provide any required semantics, state, buttons, or links.
