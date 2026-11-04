# Badge

## Intended use

Short status, category, or count labels.

## Implementation details

- Badge renders short status text with component-local badge styling.
- Badge stays sized to its content, including inside flex and grid layouts.
- Set `dismissable` to add a Close x and handle it with `onDismiss`.
- Set `color` to `destructive`, `warning`, or `success` for semantic status labels, and combine it with any emphasis treatment.
- Badge inherits emphasis unless its optional `emphasis` prop sets one explicitly.
- Debug mode highlights badge text in red.
