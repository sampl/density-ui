# Separator

## Intended use

Visual and semantic division between content.

## Implementation details

- Separator wraps Base UI's semantic separator, defaults to horizontal, and accepts `orientation="horizontal"` or `orientation="vertical"`.
- Its component-local styling renders identically on a generic element and a native `hr`, so consumers can choose either semantic element without changing the divider color.
- Optional named gap adds space on both sides of the line: vertical space for horizontal separators, horizontal space for vertical separators. It defaults to none; sizes run from 2xs through 3xl, with lg adding 1rem per side.
- The divider uses the same regular theme border color as View outlines and edges.
- Spacing uses outer margins so the divider stays a 1px hairline.
- Visual debug mode colors the divider red.

## TODO

### Later

- Infer Separator orientation from its context.
