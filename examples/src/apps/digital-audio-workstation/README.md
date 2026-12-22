# DAW

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang arpeggiator -->

- [Package guidance](../../../README.md).
- A simulated audio workstation with an arrangement of audio and MIDI clips and a full-width session status bar. It plays and records no audio.
- Available in the public examples gallery and the internal example browser. Both open in Dracula dark.
- Scoped custom-style exceptions retain the precise resize-rail seam budget, bounded track and channel geometry, and audio clip colors.

## User experience

- The left side of the window toolbar shows song position, time signature and tempo.
- Enter a bar, beat and subdivision separated by dots to move the playhead. Press Enter or leave the field to seek. Escape and invalid entries restore the current song position.
- Use the grouped buttons in the center to play, pause, stop or jump to either end. The separate Loop toggle repeats the arrangement. At narrow widths the toolbar scrolls and the macOS controls stay fixed.
- Zoom the arrangement with the controls in the mixer header. The playhead stays at the same song position.
- The ruler marks four beats per bar across 32 bars. The ticks stay aligned with clips and the playhead as you zoom. Labels show odd bars below 175% zoom and every bar at 175% and above.
- Scroll vertically to move track controls, clips and mixer channels together. The ruler stays visible. Scroll the zoomed timeline horizontally to reveal more clips. The arrangement has no edge fades.
- Drag the right edge of the track list to resize it. The edge has no visible border at rest.
- Set the tempo and scrub the arrangement. Stereo meters stay visible at zero before playback and while paused, stopped or scrubbing. During playback, they reflect each track’s volume, pan, mute and solo settings.
- Select a track with its instrument icon. Edit the name beside it without changing the selection, mix or effects. Press Enter or leave the field to save, or press Escape to cancel. Blank names revert to the previous name.
- Use the speaker, headphones and record icons next to each track name on the left to mute, solo or arm the track for recording.
- Selected controls use secondary emphasis. Mute turns yellow, solo turns blue and record turns red. All three return to neutral tertiary emphasis when off. The record icon stays a solid dot in both states.
- Each mixer channel lines up with its track on the right. The L and R markers sit below the pan dial. Drag up or right to pan right, down or left to pan left. Use the adjacent slider for volume.
- The selected track’s effects appear below the arrangement. The row includes an equalizer, compressor, tape delay, plate reverb, looper and arpeggiator.
- Each stereo meter has two vertical bars with individually rounded segments. Both fill from the bottom, revealing fixed bands of green from 0, yellow from 75 and red from 95 on a 0–100 scale.
- The stereo meter beside the compressor curve mirrors the selected track’s mixer levels.
- Each effect’s three-dot button accepts clicks without opening a menu or changing settings.
- The arpeggiator stacks Key above Pattern on the left. Each outlined menu fills its column with its label above. Choosing either updates the notes on the right.
- The rate, gate and swing dials form a two-column grid below the menus in tall drawers and beside them in short drawers. They are for display only.
- The remaining effects are visual. The equalizer gives its graph the full panel below its heading. Switching tracks keeps the mix intact.
- Large markers highlight four points on the equalizer curve and one on the compressor curve. They stay round as the graphs resize.
- The looper uses the timeline’s playhead shape to mark both ends of the loop. The waveform fades outside those fixed markers.
- Plate reverb shows Silver room in a full-width outlined menu above the dials. The Preset label sits above the menu.
- Plate reverb fits its width to six dials in three columns, switching to two columns in tall drawers. In the shortest drawers, all six dials fit into one row. The other effects keep a fixed width.
- Plate reverb dials stay the same size as the compressor and tape delay dials, with each value below its label.
- Effect dials align to the left with a consistent gap between controls. Plate reverb and the arpeggiator keep their rows at the top as the drawer grows.
- Drag the divider above the effects or focus it and press the up and down arrows. The graphs resize with the drawer, and the browser remembers its height.
- The effects drawer grows to 400px at most. Shorter windows limit it further to keep the arrangement visible.
- All six effects panels use depth 2 above the recessed drawer at depth −2. Spacing separates the panels.
- Wider windows leave space after the last effect. In narrower windows, scroll horizontally to see more effects. Faded edges show where more content is available.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **DAW**. Workspace columns and gap, track-list alignment and shrink limit, and track-row height and borders. Timeline dimensions, clip-lane insets and borders, and clip sizing, display, and colors. Mixer sizing, channel alignment, padding, and borders, effects panel layout, and status-cluster shrink limit.
