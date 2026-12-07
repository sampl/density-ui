# Tabs

## Intended use

Selectable sections and document navigation.

## Implementation details

- Tabs is the controlled tab primitive for selectable sections and document navigation.
- Its items have optional panels, optional `childrenStart` and `childrenEnd` slots around each label, and optional `dismissable` Close x controls that report their id through `onItemDismiss`; dismissable labels inherit their shared clickable color. It accepts horizontal or vertical orientation, typed `depth`, `gap`, `padding`, `size`, emphasis, and `tabStyle`: `button`, `block`, `underline`, or `well`.
- Padding defaults to `"md"` and controls only the space inside each tab. The tab list stays unpadded in every style and orientation. Use a surrounding View when outer spacing is needed. Tab padding does not change typography, panel content, nested components, or Close controls.
- When tabs own their panels, `listWrapper` can wrap just the tab strip in a View without padding the panels. It receives the complete scrolling or non-scrolling list region. Omit it unless the strip needs separate spacing, such as pill tabs beside a panel edge. Constrain the wrapper's height for a bounded vertical strip.
- The selected block tab receives Tabs' depth, which defaults to `0`, so it can join the matching surface without giving inactive tabs a surface.
- Well tabs share a rounded track at the requested depth, defaulting to recessed depth -1 so the track stays visible on a base surface. Explicit depth values take priority. The track hugs its tabs rather than filling the available width. The selected tab uses the same selected fill as button tabs, with a subtle shadow and no border. Inactive tabs remain transparent and borderless.
- The well highlight slides and resizes smoothly between selections, includes dismiss controls, and follows horizontal, vertical, scrolling, and right-to-left layouts. Reduced motion disables the transition.
- Dimensional themes apply depth effects to the well track. A filled selected highlight paints its selected control effects once on the moving indicator; tab labels and underline tabs do not add duplicate shadows.
- Tab close buttons use ghost appearance and secondary emphasis. Set `appearance` and `emphasis` for the selected tab independently.
- Tab labels align to the start in every style and follow the writing direction. Plain text uses the theme's title weight.
- Set `radius` to change the rounding on each tab's surface, including the shared surface around a dismissable label and its Close control.
- Horizontal tabs keep their content width and scroll instead of shrinking. Opt into `equalWidth` to give horizontal tabs equal space as the list shrinks. Each tab, including its Close control when present, is capped at 24rem by default. Pass a maximum width to set a different cap.
- Standalone SVG icons that follow the text color use one lower neutral contrast step in either slot. Disabled tabs and primary button-style tabs use the control foreground for their icons.
- Use `value` and `onValueChange`, and omit item content for document navigation.
- Tab lists stay on one row or column and scroll in their orientation by default. Panels stay outside the scroll area. Constrain the available width for horizontal tabs or the height for vertical tabs. Use `scrollable={false}` to disable scrolling. Scrollable tab lists show short edge fades where more content is hidden; each fade disappears at its endpoint. Fade color follows the Tabs depth, so set depth to match the surrounding surface for styles without a well.
- An overflowing tab strip scrolls without a visible scrollbar and keeps keyboard navigation.
- Visual debug mode colors the selected underline red.
