# Tooltip

## Intended use

Brief contextual descriptions for controls.

## Implementation details

- The popup fades and subtly scales from its anchor over 140ms on entry and 100ms on exit. Reduced motion and immediate transitions are instant.
- Set `hoverDelay` in milliseconds to change the 600ms hover wait. Keyboard focus opens immediately.
- The open popup provides an accessible description for its trigger while preserving any existing description.
- Tooltip owns a fixed, theme-aware popup surface rather than exposing depth.
- `radius` defaults to `"sm"` and accepts the shared Density radius values.
- Tooltip text uses the surrounding size scope's one-step-down typography.
- Visual debug mode colors the popup outline and text red.
