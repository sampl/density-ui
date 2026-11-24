# Slider

## Intended use

Choosing a numeric value from a range.

## Implementation details

- Slider uses private control anatomy styles, with a visible full-span rail and centered thumb.
- Set `showFill={false}` to hide the active fill while keeping the rail and thumb visible.
- Omit emphasis or choose primary to keep the accent thumb and fill. Secondary uses the secondary control background; tertiary uses the strong border color. The neutral rail, visible focus ring, and disabled colors stay consistent across tiers.
- It defaults to a horizontal rail.
- Set `orientation="vertical"` to render a tall, narrow control that fills its available height.
- Give the slider or its containing layout a definite height when using the vertical orientation.
- Debug mode colors the value and fill red and outlines the track and thumb.
- Rounding defaults to medium. The thumb uses the selected radius, and the track and fill scale proportionally.
