# Panel

## Intended use

Contained, optionally scrollable layout regions.

## Implementation details

- Panel is implemented with [View](../View/README.md). It defaults to vertical flex, base depth 0, padding enabled, and no border. Size and emphasis inherit by default.
- Set `dismissable` to show a Close control and handle it with `onDismiss`.
- Set `scroll` to wrap the body in ScrollArea. Scrubbers appear on interaction by default. Use `scrollbarVisibility="always"` to keep them visible. Use `scrollAnchor` and `showReturnToBottom` to control scroll positioning and the optional return action.
- `nativeTitle` maps to the native title attribute.
