# Badge

## Intended use

Short status, category, or count labels.

## Implementation details

- Badge renders short status text with component-local badge styling.
- Set `dismissable` to add a Close x and handle it with `onDismiss`.
- Set `color` to `destructive`, `warning`, or `success` for semantic status labels, and combine it with any emphasis treatment.
- Badge inherits emphasis unless its optional `emphasis` prop sets one explicitly.
