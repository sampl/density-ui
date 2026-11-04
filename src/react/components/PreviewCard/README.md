# PreviewCard

## Intended use

Hover or focus previews of related content.

## Implementation details

- PreviewCard uses `Heading` for its optional title and subtitle without adding padding inside a hover or focus card surface.
- Visual debug mode colors the popup outline and text red.
- Set `dismissable` to add a Close x and handle dismissal with `onDismiss`.
