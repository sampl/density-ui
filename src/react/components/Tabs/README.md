# Tabs

## Intended use

Selectable sections and document navigation.

## Implementation details

- Tabs is the controlled tab primitive for selectable sections and document navigation.
- Its items have optional panels, optional `childrenStart` and `childrenEnd` slots around each label, and optional `dismissable` Close x controls that report their id through `onItemDismiss`; dismissable labels inherit their shared clickable color. It accepts horizontal or vertical orientation, typed `depth`, `gap`, `padding`, `size`, emphasis, and `tabStyle`: `button`, `block`, `underline`, or `well`. `padding` controls only the tab-list wrapper, not individual tabs.
- The selected block tab receives Tabs' depth, which defaults to `0`, so it can join the matching surface without giving inactive tabs a surface.
- Well tabs share a rounded track at the requested depth, defaulting to recessed depth -1 so the track stays visible on a base surface. Explicit depth values take priority. The track hugs its tabs rather than filling the available width. The selected tab uses the same selected fill as button tabs, with a subtle shadow and no border. Inactive tabs remain transparent and borderless.
- The well highlight slides and resizes smoothly between selections, includes dismiss controls, and follows horizontal, vertical, scrolling, and right-to-left layouts. Reduced motion disables the transition.
- Tab close buttons use ghost appearance and secondary emphasis. Set `appearance` and `emphasis` for the selected tab independently.
- Tab labels align to the start in every style and follow the writing direction. Plain text uses the theme's title weight.
- Standalone SVG icons that follow the text color use one lower neutral contrast step in either slot. Disabled tabs and primary button-style tabs use the control foreground for their icons.
- Use `value` and `onValueChange`, and omit item content for document navigation.
- Use `scrollable` to let the tab list scroll in its orientation while keeping panels outside the scroll area. Constrain the available width for horizontal tabs or the height for vertical tabs. Scrollable tab lists show short edge fades where more content is hidden; each fade disappears at its endpoint. Fade color follows the Tabs depth, so set depth to match the surrounding surface for styles without a well.
- An overflowing tab strip scrolls without a visible scrollbar and keeps keyboard navigation.
- Visual debug mode colors the selected underline red.

## TODO

### Later

- Make overflow scrolling automatic when the tab list runs out of space. Preserve existing tab sizing and keyboard navigation.
