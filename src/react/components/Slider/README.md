# Slider

## Intended use

Choosing a numeric value from a range.

## Implementation details

- Slider uses private control anatomy styles, with a visible full-span rail and centered thumb.
- It defaults to a horizontal rail.
- Set `orientation="vertical"` to render a tall, narrow control that fills its available height.
- Give the slider or its containing layout a definite height when using the vertical orientation.
- Debug mode colors the value and fill red and outlines the track and thumb.
