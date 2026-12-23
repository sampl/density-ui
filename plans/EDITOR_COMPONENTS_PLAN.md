# Shared controls for the DAW and video editor

Move repeated layout, drawing and input behavior into Density. Keep the song, clips, playback clock and selection rules in the [DAW](../examples/src/apps/digital-audio-workstation/) and [video editor](../examples/src/apps/video-editor/). The APIs below are proposals.

## 1. Centered toolbar slots for Window

- Add optional `headerStart`, `headerCenter` and `headerEnd` slots to [Window](../src/react/components/Window/Window.tsx). Preserve the existing `header` mode and use types to prevent mixing it with slots.
- Center the middle group against the whole window. Account for Mac controls at the start and Windows controls at the end. When space runs out, shift the center just enough to avoid overlapping the sides. Allow horizontal scrolling if the controls cannot fit on one line.
- Place DAW timing in the start slot and transport in the center. Keep zoom in the mixer header. Migrate the video editor’s header and remove both examples’ manual offsets. Preserve the existing control order and keyboard navigation.
- Verify the center stays put as side content changes. Cover missing slots, both operating systems, no window controls, narrow widths and legacy headers.

## 2. Knob

- Turn the [shared dial drawing](../examples/src/apps/digital-audio-workstation/Dial.tsx) and the DAW’s pan interaction into a controlled `Knob`. Follow Slider conventions for `value`, `min`, `max`, `step`, `onValueChange`, size and color.
- Default the arc origin to the minimum. Allow a center origin for bipolar controls such as pan. Keep the pointer and filled arc aligned at both limits and at center.
- Support dragging up or right to increase, down or left to decrease, arrow keys, Home and End. Use one accessible slider with an accessible name and formatted value. A display-only mode should draw the same dial without adding a focus target.
- Replace the pan overlay and effect dials. Verify clamping, step rounding, drag cancellation, keyboard changes and readable left, center and right values. Check that effect knobs stay decorative.

## 3. Color thresholds for MeterLinear

- Add optional `thresholds` to the single-value mode of [MeterLinear](../src/react/components/MeterLinear/MeterLinear.tsx). Each entry supplies a lower bound and a Density color. Keep the existing solid color and stacked items modes mutually exclusive with thresholds.
- Define boundaries in the meter’s own units. For example, use green from 0, yellow from 75 and red from 95 on a 0–100 scale. Keep the bands fixed across the full range and reveal only the portion below the reading. Preserve segment gaps.
- Require ascending bounds starting at the minimum. Cover exact boundaries, nonzero minima, invalid bounds, clamped readings and both orientations. Ensure a reading of 30 stays green.
- Replace each DAW stereo graphic with two vertical meters. Keep left and right signal calculations in the example. Check contrast across themes and preserve the existing accessible treatment.

## 4. Configurable Ruler subdivisions

- Extend [Ruler](../src/react/components/Ruler/Ruler.tsx) with a positive `majorStep` in domain units and a positive integer `minorDivisions` per major interval. Preserve automatic decimal spacing and five subdivisions when omitted.
- Use beats as the DAW domain. A major step of four and four equal divisions give one tick per beat. Use the existing `formatValue` to label beat zero as bar one and skip alternate labels when zoomed out. Keep song flags in the example.
- Share the ruler’s horizontal scale with clips and the playhead. Check fractional steps, zoom, the first and last ticks, invalid inputs and the existing 2,000-tick limit. Confirm the video editor’s time ruler is unchanged with default props.

## 5. Shared Playhead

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
