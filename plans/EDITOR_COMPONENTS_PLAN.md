# Shared controls for the DAW and video editor

Extend Density with a knob for the DAW and a shared playhead for both editors. Keep the song, clips, playback clock and selection rules in the [DAW](../examples/src/apps/digital-audio-workstation/) and [video editor](../examples/src/apps/video-editor/). The APIs below are proposals.

## 1. Knob

- Turn the [shared dial drawing](../examples/src/apps/digital-audio-workstation/Dial.tsx) and the DAW’s pan interaction into a controlled `Knob`. Follow Slider conventions for `value`, `min`, `max`, `step`, `onValueChange`, size and color.
- Default the arc origin to the minimum. Allow a center origin for bipolar controls such as pan. Keep the pointer and filled arc aligned at both limits and at center.
- Support dragging up or right to increase, down or left to decrease, arrow keys, Home and End. Use one accessible slider with an accessible name and formatted value. A display-only mode should draw the same dial without adding a focus target.
- Replace the pan overlay and effect dials. Verify clamping, step rounding, drag cancellation, keyboard changes and readable left, center and right values. Check that effect knobs stay decorative.

## 2. Shared Playhead

- Extract the handle, line, focus indicator and seeking behavior from [Arrangement](../examples/src/apps/digital-audio-workstation/Arrangement.tsx) and [VideoTimeline](../examples/src/apps/video-editor/VideoTimeline.tsx). Use controlled `value`, `duration`, optional `max`, keyboard `step` and `onValueChange`. Accept a label and formatted value for assistive technology.
- Position the line at `value / duration` across the full timeline content. Clamp seeks to the allowed range. Keep pointer snapping separate from keyboard increments. Handle an empty timeline without dividing by zero.
- Give the visual line and seek target separate bounds. The line spans the tracks without blocking clip actions. Let the editor choose where a drag can begin. Preserve pointer capture, keyboard seeking and focus visibility.
- Keep playback, zoom, scroll following and track selection in each editor. Verify pointer coordinates after horizontal scrolling and seek while zoomed in.

| Editor       | Position and end behavior                                                                 | Verification                                                                            |
| ------------ | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| DAW          | Continuous beats through the full duration, with quarter-beat keyboard steps              | Drag to beat 128 of 128. The line reaches the right edge.                               |
| Video editor | Round pointer positions down to whole frames. The last valid frame is duration minus one. | Seek to the right edge of 100 frames. Select frame 99 and keep picture clips clickable. |

## Delivery and verification

- Ship each change independently with component tests, preview examples, public types, API metadata and updated component documentation. Use existing theme tokens and preserve current defaults.
- Migrate each example only after its replacement passes the behavior checks above. Remove superseded styles, overlays and lint exceptions as part of that migration.
- Run types, lint, spelling, formatting and unit tests. Review both editors at narrow and wide sizes, including keyboard use, zoom and resized panes. Refresh affected preview screenshots.
