# Accordion

## Intended use

Expandable, controlled sections for dense layouts.

## Implementation details

- Accordion is controlled through `value` and `onValueChange`, fills its available width, and keeps its square-edged triggers flush with each other and their panels.
- Its compact toolbar-like headers use Accordion-specific trigger anatomy with the clickable interaction primitive, support optional start and end content, and use depth `0` by default.
- `border` defaults to `true` and applies borders to the full header row, including actions, and expanded content; set it to `false` to render neither.
- Items hide their rotating disclosure chevron by default; set `chevronPosition` to `start` or `end` to show one.
- End content and an end chevron share an aligned trailing control group, in that order.
- Use item `headerActions` for trailing buttons or other interactive controls. Actions sit beside the heading and disclosure button, remain keyboard accessible, and do not toggle the section. Callers own their enabled state. Keep start and end content non-interactive.
- The title fills available header space and truncates when needed; optional leading content may be omitted without moving trailing controls away from the right edge.
- Visible chevrons use size-aware alignment at their selected control edge.
- Standalone SVG icons that follow the text color use the same contrast as the chevron, including the control foreground on disabled headers.
- `headerDepth` and `panelDepth` set shared depth defaults; items may override their header depth.
- `padding` controls both header and panel insets with `none`, `sm`, `md`, or `lg`. It defaults to `md`; item padding overrides both areas for that item. Nested components keep their own padding.
- When set, `size` establishes one typography scope on the accordion root. Both headers and raw expanded content inherit it; the expanded content renders in a `View` at depth `-1` with the Accordion’s chosen padding and transitions smoothly when opening and closing. Use item `padding="none"` for flush sidebar compositions, without changing nested controls.
- Set `fill` when an Accordion fills a height-constrained parent, then set `scroll` on items whose expanded content should fill its available space and scroll independently.

## TODO

### Maybe

- Standardize Accordion and Tree interaction presentations with Navigation, List, and Button.
