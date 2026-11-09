# Accordion

## Intended use

Expandable, controlled sections for dense layouts.

## Implementation details

- Accordion is controlled through `value` and `onValueChange`, fills its available width, and keeps its square-edged triggers flush with each other and their panels.
- Its compact toolbar-like headers use Accordion-specific trigger anatomy with the clickable interaction primitive, support optional start and end content, and use depth `0` and padding `3xl` by default.
- `border` defaults to `true` and applies borders to both headers and expanded content; set it to `false` to render neither.
- Items hide their rotating disclosure chevron by default; set `chevronPosition` to `start` or `end` to show one.
- End content and an end chevron share an aligned trailing control group, in that order.
- The title fills available header space and truncates when needed; optional leading content may be omitted without moving trailing controls away from the right edge.
- Visible chevrons use size-aware alignment at their selected control edge.
- Standalone SVG icons that follow the text color use the same contrast as the chevron, including the control foreground on disabled headers.
- `headerDepth`, `headerPadding`, `panelDepth`, and `panelPadding` set shared presentation defaults; items may override their own header depth and panel padding.
- When set, `size` establishes one typography scope on the accordion root. Both headers and raw expanded content inherit it; the expanded content renders in a `Panel` at depth `-1` with local padding by default and transitions smoothly when opening and closing. Callers may set per-item `panelPadding={false}` for flush sidebar compositions.
- Set `fill` when an Accordion fills a height-constrained parent, then set `scroll` on items whose expanded content should fill its available space and scroll independently.
