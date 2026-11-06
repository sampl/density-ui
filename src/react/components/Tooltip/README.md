# Tooltip

## Intended use

Brief contextual descriptions for controls.

## Implementation details

- The popup fades and subtly scales from its anchor over 140ms on entry and 100ms on exit. Existing hover delays are preserved; reduced motion and immediate transitions are instant.
- Tooltip owns a fixed, theme-aware popup surface rather than exposing depth.
- `radius` defaults to `"sm"` and accepts the shared Density radius values.
- Tooltip text uses the surrounding size scope's one-step-down typography.
- Visual debug mode colors the popup outline and text red.
