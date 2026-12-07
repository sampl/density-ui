# Slider

## Intended use

Choosing a numeric value from a range.

## Implementation details

- Size controls the thumb, control dimensions, text, and spacing. Track thickness is independent: small, medium, and large are 2px, 4px, and 6px, defaulting to small.

- Slider uses private control anatomy styles, with a visible full-span rail and centered thumb.
- Set `showFill={false}` to hide the active fill while keeping the rail and thumb visible.
- Slider shares its color recipe with Progress, meters, and Spinner: an item-colored rail and matching foreground colors for the thumb and fill.
- Emphasis follows the surrounding scope unless set explicitly and defaults to primary without a scope. Secondary and tertiary use their matching foreground tiers. Focus and disabled treatments stay consistent across tiers.
- It defaults to a horizontal rail.
- Set `orientation="vertical"` to render a tall, narrow control that fills its available height.
- Give the slider or its containing layout a definite height when using the vertical orientation.
- Debug mode colors the value and fill red and outlines the track and thumb.
- Rounding defaults to medium. The thumb uses the selected radius, and the track and fill scale proportionally.
