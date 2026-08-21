# Panel

## Intended use

Contained, optionally scrollable layout regions.

## Implementation details

- Panel composes `View` for its flex layout and defaults to `depth="1"`, `orientation="vertical"`, `padding="md"`, and `border="none"`; omit `size` and `emphasis` to inherit presentation scopes.
- Set `dismissable` to add a Close x and handle it with `onDismiss`.
- `padding` and `gap` accept `none` or any Density size, `nativeTitle` maps to the DOM title attribute, `scroll` wraps its body in `ScrollArea`, `scrollbarVisibility` defaults to `hover` and accepts `always` for persistent scrubbers, `scrollAnchor` and `showReturnToBottom` forward scroll positioning and the optional return action, and `border="border"` adds the shared layout-safe outline.
