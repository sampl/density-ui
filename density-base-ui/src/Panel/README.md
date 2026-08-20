# Panel

## Intended use

Contained, optionally scrollable layout regions.

## Implementation details

Panel composes `View` for its flex layout and defaults to `depth="1"`, `orientation="vertical"`, and `padding="md"`; omit `size` and `emphasis` to inherit presentation scopes. `padding` and `gap` accept `none` or any Density size, `nativeTitle` maps to the DOM title attribute, `scroll` wraps its body in `ScrollArea`, `scrollbarVisibility` defaults to `hover` and accepts `always` for persistent scrubbers, and `border` adds a full outline border.

