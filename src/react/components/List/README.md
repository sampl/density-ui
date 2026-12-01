# List

## Intended use

- Standalone ordered or unordered lists of links, button actions, and static content.
- See the package [README](../../../../README.md) for shared component conventions.

## Behavior

- `padding` controls row insets with `none`, `sm`, `md`, or `lg`. It defaults to `md` and scales with row size and the theme padding factor. Individual items may override the same padding scale.

- Each item takes a title and optional subtitle. Text pairs default to a compact vertical stack; `textOrientation="horizontal"` aligns their baselines. Text orientation does not change the list layout or its keyboard behavior.

- Supply a stable ID and title for every item. Links keep their native destinations and actions use native buttons. Current and active states come from the caller.
- Enabled links and actions share one Tab stop. Up and Down move between them, and Home and End jump to the ends. Tab re-enters on the last focused row while it is still enabled.
- Static rows can contain interactive controls in their slots. Place separate controls on link or action rows alongside the primary control so they keep their normal Tab behavior. Hover-only controls also reveal on keyboard focus.
- Subtitle text is one neutral contrast step below the row emphasis, clamped at tertiary. Disabled titles and subtitles share the disabled foreground. Hover and selected states retain the row's contrast hierarchy.
- Standalone SVG icons that follow the text color use the same lower contrast as the subtitle in either slot, including the disabled foreground on disabled rows.
- Rows default to ghost appearance and primary emphasis. Emphasis sets the foreground strength and depth sets the surface. Subtitle size is one step smaller, with a minimum of 2xs.
- Paired titles and subtitles use compact line heights with a one-pixel gap. Single-line rows keep their normal typography and minimum height.
- Titles and subtitles truncate when space is limited. Optional leading slots take space only when populated, and trailing content stays aligned to the edge.
- Select, Combobox, Command, ContextMenu, and DropdownMenu share the private row renderer and keep their own Base UI focus and activation behavior.

## TODO

### Later

- Extract relative subtitle sizing into the shared utility for relative sizes and ChatMessage depth.

### Maybe

- Consider a utility that handles `children`, `childrenStart`, and `childrenEnd` props, shared with View and toolbar layouts. List rows may just combine this utility with a button presentation.
