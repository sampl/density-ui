# Video editor

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
- A timeline-first workspace for a short Iceland road-trip film. Below the window toolbar, a border surrounds the media bin, program monitor, and timeline. A single dividing line separates them from the status footer. The bin, monitor, and timeline share a set of local photographic stills.
- The window header groups gray macOS controls with Home, Undo, and Redo on the left and Help and Sidebar on the right. Centered breadcrumb buttons show All projects / Iceland road trip. Long project names truncate while the chevron stays visible. At narrow widths the toolbar scrolls and the macOS controls stay fixed.
- The recessed strip of underlined tabs opens on Media. Keyframes, Titles, Transitions, and Effects each open an empty panel. Returning to Media restores its selected folder and view.
- The media sidebar opens on All footage. Library filters the clips by Cloud drive, Field drive, or Travel drive. Project files groups the footage into seven subject folders, including Waterfalls, Glaciers, and Roadside stops.
- The sidebar uses flat lists with tertiary headings and secondary rows. Clip names in both media views, the clip count, timeline ruler, and status footer use tertiary emphasis.
- All footage contains 12 shots. Six make up the 36-second cut. Selecting one cues it on the timeline. Selecting an unused shot previews its still and keeps the playhead in place.
- Hover over or focus a source thumbnail or picture clip to see its filename and resolution.
- Options and Color palette sit to the left of the centered playback controls beneath the monitor. More options sits at the right.
- Five large square ghost controls play or pause the sequence, seek between cuts, and jump to the first or last frame. Play and Pause use secondary emphasis, and the four navigation controls use tertiary emphasis. Hovering over the picture reveals an illustrative button for viewing it in full screen.
- The current time and total duration stay beside the ruler as the timeline scrolls. The toolbar groups larger editing controls with a zoom slider and its current percentage in tertiary emphasis. Split and bookmark operate at the playhead. The cursor button and its chevron are illustrative.
- The compact footer shares the timeline tracks’ recessed surface. It shows a checkmark beside “File saved” on the left and the sequence aspect ratio, resolution, and frame rate on the right.
- The edit opens in Onyx on the Ring road shot. Filmstrips show the picture edit, with titles and audio waveforms on their own tracks.
- The shared Density ruler spaces its ticks to fit the visible time range and labels elapsed minutes and seconds. The playhead spans all tracks.
- Drag the divider between the media sidebar and clips to resize the sidebar. The divider beside the monitor resizes the whole media bin, and the divider above the timeline tools adjusts the track area’s height. All three support arrow keys and remember their positions.
- Editor-local components use Density Core attributes for layout and presentation.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- Keep editor-specific geometry for the widescreen monitor, duration-weighted filmstrips, waveforms, and playhead.
